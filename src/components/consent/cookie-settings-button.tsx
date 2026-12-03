"use client";
import { openCookieSettings } from "@/lib/consent";

/** Opens the cookie settings dialog. Used in footers and on the Cookie Policy. */
export function CookieSettingsButton({ className = "", children = "Cookie settings" }: { className?: string; children?: React.ReactNode }) {
  return (
    <button type="button" onClick={openCookieSettings} className={`cursor-pointer border-0 bg-transparent p-0 font-[inherit] ${className}`}>
      {children}
    </button>
  );
}
