import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import ts from "typescript";

test("Meta requires opt-in and counts the financing journey once", () => {
  const window = new EventTarget();
  const values = new Map();
  window.localStorage = {getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
  const scripts = [];
  const location = new URL("https://istng.com/solar-financing");
  window.location = location;
  let cleanup;
  const modules = {
    react: {useEffect:run=>{cleanup=run()}},
    "next/navigation": {usePathname:()=>location.pathname},
  };
  function load(file) {
    const source = readFileSync(new URL("../"+file, import.meta.url),"utf8");
    const exports = {};
    const code = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
    vm.runInNewContext(code,{exports,window,location,Event,performance,require:key=>modules[key],
      document:{cookie:"",createElement:()=>({}),head:{appendChild:s=>scripts.push(s)}},
      process:{env:{NEXT_PUBLIC_META_PIXEL_ID:"123"}}});
    return exports;
  }
  const consent = load("lib/analytics-consent.ts");
  modules["@/lib/analytics-consent"] = modules["./analytics-consent"] = consent;
  const {MetaPixel} = load("components/layout/meta-pixel.tsx");
  const {trackLead} = load("lib/lead-analytics.ts");
  window.gtag = ()=>{};
  values.set("integrated_solutions_cookie_consent","accepted");
  MetaPixel();
  assert.equal(scripts.length,0);
  consent.persistAnalyticsConsent("declined");
  MetaPixel();
  assert.equal(scripts.length,0);
  consent.persistAnalyticsConsent("accepted");
  MetaPixel(); cleanup();
  MetaPixel(); cleanup();
  location.href = "https://istng.com/book-consultation?payment=instalments#project-enquiry";
  MetaPixel();
  trackLead("consultation");
  cleanup();
  location.pathname = "/thank-you";
  MetaPixel();
  assert.equal(scripts.length,1);
  assert.deepEqual(Array.from(window.fbq.queue,e=>e[2]),[false,undefined,"PageView","ViewContent","PageView","Lead"]);
  assert.doesNotMatch(JSON.stringify(window.fbq.queue),/instalments/);
  consent.persistAnalyticsConsent("declined");
  location.pathname = "/";
  MetaPixel();
  trackLead("hero");
  assert.equal(window.fbq.queue.length,6);
});

