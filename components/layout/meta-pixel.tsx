"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { hasMetaConsent } from "@/lib/analytics-consent";

const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "1878297056810199";
type Pixel = ((...args: unknown[]) => void) & {
  disablePushState?: boolean;
  queue: unknown[][];
  callMethod?: (...args: unknown[]) => void;
};
declare global {
  interface Window { fbq?: Pixel; _fbq?: Pixel }
}

let lastPath = "";
let initialized = false;

function permitted() {
  return hasMetaConsent() && !/^\/(sanity|admin|api|thank-you)(\/|$)/.test(location.pathname);
}

function startPixel(id: string) {
  if (initialized) return;
  if (!window.fbq) {
    const queue: Pixel = Object.assign(function (...args: unknown[]) {
      if (queue.callMethod) queue.callMethod.apply(queue, args);
      else queue.queue.push(args);
    }, { queue: [] as unknown[][], loaded: true, version: "2.0" });
    // Next.js route changes are tracked explicitly below.
    queue.disablePushState = true;
    window.fbq = window._fbq = queue;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  window.fbq("set", "autoConfig", false, id);
  window.fbq("init", id);
  initialized = true;
}

export function MetaPixel() {
  const path = usePathname();
  useEffect(() => {
    if (!["istng.com", "www.istng.com"].includes(location.hostname) || !/^\d+$/.test(pixelId) || !permitted()) {
      lastPath = "";
      return;
    }
    function lead() {
      if (permitted()) window.fbq?.("trackSingle", pixelId, "Lead");
    }
    try {
      startPixel(pixelId);
      if (lastPath !== path) {
        lastPath = path;
        window.fbq?.("trackSingle", pixelId, "PageView");
        if (path === "/solar-financing") window.fbq?.("trackSingle", pixelId, "ViewContent");
      }
    } catch { return; }
    window.addEventListener("ist:enquiry-success", lead);
    return () => window.removeEventListener("ist:enquiry-success", lead);
  }, [path]);
  return null;
}
