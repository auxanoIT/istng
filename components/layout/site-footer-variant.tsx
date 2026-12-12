"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { CookiePreferences } from "./cookie-preferences";

export function SiteFooterVariant({ children, email, phone }: { children: ReactNode; email: string; phone: string }) {
  if (usePathname() !== "/thank-you") return children;
  return <footer className="bg-[var(--brand-navy)] px-6 py-5 text-white">
    <div className="mx-auto flex max-w-[1040px] flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
      <p className="font-medium">Integrated Solutions Technology</p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <a href={`mailto:${email}`} className="underline-offset-4 hover:underline">{email}</a>
        <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="underline-offset-4 hover:underline">{phone}</a>
        <CookiePreferences />
      </div>
    </div>
  </footer>;
}
