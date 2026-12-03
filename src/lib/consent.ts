/**
 * Cookie consent: one cookie, `tidypin_consent`, holds the visitor's choice. Essential cookies are always on and are not stored here.
 * Analytics and marketing are off until the visitor turns them on. Google Tag Manager reads the same choice through Google Consent Mode
 * (see components/google-tag-manager.tsx), so its tags stay off until permission is given.
 */
export const CONSENT_COOKIE = "tidypin_consent";
export const OPEN_SETTINGS_EVENT = "tidypin:open-cookie-settings";

export type Consent = { analytics: boolean; marketing: boolean };
export type ConsentKind = "all" | "none" | "mixed";

const listeners = new Set<() => void>();

/** The raw cookie value ("" when no choice has been made yet). Server: undefined, because the cookie is unknown there. */
export function getRaw(): string {
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`));
  return m ? m[1] : "";
}
export const getServerRaw = (): undefined => undefined;

export function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
}

export function parseConsent(raw: string | undefined): Consent | null {
  if (!raw) return null;
  try {
    const j = JSON.parse(decodeURIComponent(raw)) as { a?: number; m?: number };
    return { analytics: j.a === 1, marketing: j.m === 1 };
  } catch {
    return null;
  }
}

export function kindOf(c: Consent): ConsentKind {
  return c.analytics && c.marketing ? "all" : !c.analytics && !c.marketing ? "none" : "mixed";
}

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

/** Saves the choice for a year and tells Google Tag Manager. */
export function saveConsent(c: Consent) {
  const value = encodeURIComponent(JSON.stringify({ a: c.analytics ? 1 : 0, m: c.marketing ? 1 : 0, v: 1 }));
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
  (window as GtagWindow).gtag?.("consent", "update", {
    analytics_storage: c.analytics ? "granted" : "denied",
    ad_storage: c.marketing ? "granted" : "denied",
    ad_user_data: c.marketing ? "granted" : "denied",
    ad_personalization: c.marketing ? "granted" : "denied",
  });
  listeners.forEach((l) => l());
}

export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
