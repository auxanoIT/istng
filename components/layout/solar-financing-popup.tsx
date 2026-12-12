"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import Image from "@/components/ui/site-image";
import { readAnalyticsConsent } from "@/lib/analytics-consent";
import styles from "./solar-financing-popup.module.css";

const STORAGE_KEY = "ist-solar-financing-dismissed-v1";
const LINK = "/book-consultation?service=Solar%20Energy%20%26%20Power%20Solutions&payment=instalments";

export function SolarFinancingPopup() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = useRef(false);
  const [visible, setVisible] = useState(false);
  const eligible = pathname === "/" || pathname.startsWith("/services/solar-energy") || pathname.startsWith("/resources/insights/solar-energy");

  useEffect(() => {
    if (!eligible) return;
    const started = performance.now();
    let dismissed = false;
    try { dismissed = sessionStorage.getItem(STORAGE_KEY) === "1"; } catch { /* In-memory suppression still works. */ }
    function show() {
      if (dismissed || shown.current || document.visibilityState !== "visible" || !readAnalyticsConsent()) return;
      // Never interrupt another enquiry dialog or somebody using a form.
      if (document.querySelector("dialog[open], [role='dialog'][data-state='open']") || document.activeElement?.matches("input, textarea, select, [contenteditable='true']")) return;
      shown.current = true;
      setVisible(true);
    }
    const timer = window.setInterval(() => {
      if (performance.now() - started >= 25000 && window.scrollY >= 180) show();
    }, 2000);
    function exitIntent(event: MouseEvent) {
      if (event.relatedTarget === null && event.clientY <= 0 && performance.now() - started >= 10000 && window.matchMedia("(hover: hover) and (pointer: fine)").matches) show();
    }
    document.addEventListener("mouseout", exitIntent);
    return () => { clearInterval(timer); document.removeEventListener("mouseout", exitIntent); };
  }, [eligible, pathname]);

  useEffect(() => {
    const modal = dialog.current;
    if (!visible || !eligible || !modal) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modal.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { modal.close(); document.body.style.overflow = previousOverflow; previousFocus?.focus(); };
  }, [visible, eligible, pathname]);

  function dismiss() {
    try { sessionStorage.setItem(STORAGE_KEY, "1"); } catch { /* In-memory suppression still works. */ }
    setVisible(false);
  }

  if (!visible || !eligible) return null;
  return <dialog ref={dialog} className={styles.dialog} aria-labelledby="solar-financing-title" aria-describedby="solar-financing-description" onCancel={event => { event.preventDefault(); dismiss(); }} onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dismiss(); } }}>
    <div className={styles.panel}>
      <button type="button" autoFocus className={styles.close} aria-label="Close solar financing popup" onClick={dismiss}><X size={24} aria-hidden="true" /></button>
      <div className={styles.copy}>
        <h2 id="solar-financing-title">Go Solar.<br /><span>Spread the Cost.</span></h2>
        <p id="solar-financing-description" className={styles.description}>Explore instalment financing for your home or business.</p>
        <p className={styles.support}>Professionally installed. Supported after installation.</p>
        <a href={LINK} className={styles.action} onClick={dismiss}>Explore Solar Financing <ArrowRight size={18} aria-hidden="true" /></a>
        <p className={styles.terms}>Subject to eligibility, credit approval and lender terms.</p>
      </div>
      <div className={styles.photo}><Image src="/image/financing/smiling-homeowner.webp" alt="Smiling Nigerian homeowner on a terrace with rooftop solar panels in the background" fill sizes="(min-width: 700px) 360px, 420px" quality={75} className={styles.image} /></div>
    </div>
  </dialog>;
}
