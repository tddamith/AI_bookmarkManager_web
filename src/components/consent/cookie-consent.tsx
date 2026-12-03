"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  getRaw, getServerRaw, kindOf, OPEN_SETTINGS_EVENT, parseConsent, saveConsent, subscribe, type Consent, type ConsentKind,
} from "@/lib/consent";
import { links } from "@/lib/site";

const savedTitle: Record<ConsentKind, string> = {
  all: "All cookies accepted.",
  none: "Only essential cookies.",
  mixed: "Your cookie choices are saved.",
};

const pill = "inline-flex h-12 flex-1 cursor-pointer items-center justify-center rounded-pill px-4 text-[15px] font-medium";

function Switch({ label, on, onChange }: { label: string; on: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className={`relative h-7 w-12 shrink-0 cursor-pointer rounded-full border-[1.5px] border-ink p-0 ${on ? "bg-ink" : "bg-white"}`}
    >
      <span className={`absolute top-[3px] size-[19px] rounded-full ${on ? "left-[23px] bg-lime" : "left-[3px] bg-ink"}`} />
    </button>
  );
}

function Hatch({ id }: { id: string }) {
  return (
    <svg className="block size-full" aria-hidden="true">
      <defs>
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 0L14 14M-7 7L7 21M7 -7L21 7" fill="none" stroke="#111111" strokeWidth="1" strokeLinecap="square" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="#D4FA1E" />
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Cookie banner, settings dialog and "saved" confirmation (canvas artboards "Web · Cookie banner / settings / saved").
 * Nothing renders on the server: the saved choice lives in a cookie, so the first paint can't know whether to show it.
 */
export function CookieConsent() {
  const raw = useSyncExternalStore(subscribe, getRaw, getServerRaw);
  const consent = parseConsent(raw);
  const [view, setView] = useState<"prefs" | "saved" | null>(null);
  const [draft, setDraft] = useState<Consent>({ analytics: false, marketing: false });
  const [kind, setKind] = useState<ConsentKind>("none");
  const rawRef = useRef(raw);
  useEffect(() => { rawRef.current = raw; });

  useEffect(() => {
    const open = () => {
      setDraft(parseConsent(rawRef.current) ?? { analytics: false, marketing: false });
      setView("prefs");
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  useEffect(() => {
    if (view !== "saved") return;
    const t = setTimeout(() => setView(null), 7000);
    return () => clearTimeout(t);
  }, [view]);

  if (raw === undefined) return null; // server render: unknown

  function choose(c: Consent) {
    saveConsent(c);
    setDraft(c);
    setKind(kindOf(c));
    setView("saved");
  }
  function openPrefs() {
    setDraft(consent ?? { analytics: false, marketing: false });
    setView("prefs");
  }

  const showBanner = view === null && consent === null;

  return (
    <>
      {showBanner && (
        <section
          aria-label="Cookie consent"
          className="fixed inset-x-4 bottom-4 z-40 overflow-hidden rounded-[22px] border border-ink bg-white sm:inset-x-auto sm:bottom-8 sm:left-8 sm:w-[560px]"
        >
          <div aria-hidden="true" className="h-3 overflow-hidden border-b border-ink"><Hatch id="tp-ck-banner" /></div>
          <div className="flex flex-col gap-3.5 px-7 pb-[26px] pt-6 max-sm:px-5">
            <p className="text-[13px] text-ink-muted">Cookies —</p>
            <h2 className="text-[30px] font-normal leading-[1.05] tracking-[-0.035em]">We use a few cookies.</h2>
            <p className="text-[15px] leading-[1.55] text-ink-muted [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4">
              Essential cookies keep you signed in and secure. With your OK we also use analytics to see which pages help people. No ad
              tracking unless you say so. <Link href={links.privacy}>Privacy Policy</Link> · <Link href={links.cookies}>Cookie Policy</Link>
            </p>
            <div className="mt-1 flex flex-wrap gap-2.5">
              <button type="button" onClick={() => choose({ analytics: true, marketing: true })} className={`${pill} min-w-36 bg-ink text-white`}>
                Accept all
              </button>
              <button type="button" onClick={() => choose({ analytics: false, marketing: false })} className={`${pill} min-w-36 border-[1.5px] border-ink bg-white text-ink`}>
                Reject non-essential
              </button>
            </div>
            <button type="button" onClick={openPrefs} className="min-h-6 cursor-pointer self-start border-0 bg-transparent p-0 text-sm underline underline-offset-4">
              Manage cookies
            </button>
          </div>
        </section>
      )}

      {view === "prefs" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/45 p-4"
          onKeyDown={(e) => { if (e.key === "Escape") setView(null); }}
        >
          <section role="dialog" aria-modal="true" aria-labelledby="ck-title" className="w-full max-w-[600px] overflow-hidden rounded-card border border-ink bg-white">
            <div className="relative h-24 overflow-hidden border-b border-ink bg-sky">
              <svg className="absolute inset-0 block size-full" aria-hidden="true">
                <defs>
                  <pattern id="tp-ck-frame" width="176" height="90" patternUnits="userSpaceOnUse">
                    <path d="M16 16H116V71M126 16L166 66" fill="none" stroke="#111111" strokeWidth="1" strokeLinecap="square" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#tp-ck-frame)" />
              </svg>
              <button
                type="button"
                autoFocus
                onClick={() => setView(null)}
                aria-label="Close"
                className="absolute right-5 top-5 flex size-10 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink bg-white"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <div className="flex flex-col px-8 pb-[30px] pt-7 max-sm:px-5">
              <p className="text-[13px] text-ink-muted">Cookie settings —</p>
              <h2 id="ck-title" className="mb-2 mt-2.5 text-[34px] font-normal leading-[1.04] tracking-[-0.035em]">Choose what we use.</h2>
              <p className="mb-4 text-[15px] leading-normal text-ink-muted">You can change this any time from Cookie settings in the footer.</p>

              <div className="flex items-center gap-4 border-t border-ink py-4">
                <div className="grow">
                  <p className="text-base">Essential</p>
                  <p className="mt-0.5 text-[13px] leading-[1.45] text-ink-muted">Sign-in, security and remembering these choices. The site can’t work without them.</p>
                </div>
                <span className="inline-flex h-7 items-center rounded-full bg-[#D9D9D5] px-3 text-xs text-ink-muted">Always on</span>
              </div>
              <div className="flex items-center gap-4 border-t border-ink py-4">
                <div className="grow">
                  <p className="text-base">Analytics</p>
                  <p className="mt-0.5 text-[13px] leading-[1.45] text-ink-muted">Anonymous page stats so we can see what helps people.</p>
                </div>
                <Switch label="Analytics" on={draft.analytics} onChange={() => setDraft((d) => ({ ...d, analytics: !d.analytics }))} />
              </div>
              <div className="flex items-center gap-4 border-t border-ink py-4">
                <div className="grow">
                  <p className="text-base">Marketing</p>
                  <p className="mt-0.5 text-[13px] leading-[1.45] text-ink-muted">Measure our ads on other sites. Off unless you turn it on.</p>
                </div>
                <Switch label="Marketing" on={draft.marketing} onChange={() => setDraft((d) => ({ ...d, marketing: !d.marketing }))} />
              </div>

              <div className="flex flex-wrap gap-2.5 border-t border-ink pt-[18px]">
                <button type="button" onClick={() => choose(draft)} className={`${pill} min-w-36 bg-ink text-white`}>Save my choices</button>
                <button type="button" onClick={() => choose({ analytics: true, marketing: true })} className={`${pill} min-w-36 border-[1.5px] border-ink bg-white text-ink`}>Accept all</button>
              </div>
              <p className="mt-3.5 text-[13px]">
                <Link href={links.privacy} className="underline underline-offset-4">Read the Privacy Policy</Link>
                {" · "}
                <Link href={links.cookies} className="underline underline-offset-4">Cookie Policy</Link>
              </p>
            </div>
          </section>
        </div>
      )}

      {view === "saved" && (
        <div role="status" className="fixed inset-x-4 bottom-4 z-40 flex items-center gap-3.5 rounded-[22px] bg-ink py-3.5 pl-3.5 pr-4 text-white sm:inset-x-auto sm:bottom-8 sm:left-8 sm:max-w-[520px]">
          <svg width="36" height="36" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
            <circle cx="12" cy="12" r="11" fill="#D4FA1E" />
            <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#111111" strokeWidth="1.8" />
          </svg>
          <div className="grow">
            <p className="text-[15px] font-medium">{savedTitle[kind]}</p>
            <p className="mt-0.5 text-[13px] text-[#CFCFCC]">Change it any time in Cookie settings, in the footer.</p>
          </div>
          <button type="button" onClick={openPrefs} className="h-9 shrink-0 cursor-pointer rounded-full border border-white bg-transparent px-3.5 text-[13px] text-white">
            Change
          </button>
        </div>
      )}
    </>
  );
}
