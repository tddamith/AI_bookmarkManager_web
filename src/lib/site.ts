export const siteConfig = {
  name: "Tidypin",
  shortName: "Tidypin",
  tagline: "Bookmarks that organize themselves.",
  description:
    "Tidypin is an AI bookmark manager add-on for Chrome (Firefox add-on coming). Save a page in one click; AI picks the folder, writes a summary and removes duplicates.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  ),
  locale: "en_US",
  twitter: "@tidypin",
  keywords: [
    "Chrome add-on",
    "Firefox add-on",
    "Chrome bookmark add-on",
    "Firefox bookmark add-on",
    "AI bookmark manager",
    "bookmark organizer",
    "Chrome bookmark extension",
    "AI summary",
    "duplicate bookmarks",
    "side panel bookmarks",
  ],
} as const;

/** Central place for outbound / auth links. Replace "#" when the targets exist. */
export const links = {
  install: "#", // browser extension store listing
  signin: "/signin",
  signup: "/signup",
  forgot: "/forgot-password",
  plans: "/plans",
  welcome: "/welcome",
  app: "/dashboard", // signed-in home
  fresh: "/dashboard?fresh=1", // "Start fresh": open the library empty on purpose
  billing: "/account/billing", // plan, subscription, usage, payments
  paymentSuccess: "/account/billing?checkout=success", // where a confirmed PayPal checkout lands (rewritten in next.config.ts)
  checkout: "/plans", // PayPal checkout starts from the plan picker
  privacy: "/privacy",
  terms: "/terms",
  contact: "#",
} as const;

/**
 * Facts only the owner knows, used by /terms and /privacy. Replace every [PLACEHOLDER] (and have the text reviewed): until then
 * both pages show a "draft" notice, ask search engines not to index them and stay out of the sitemap.
 */
export const legal = {
  company: "[COMPANY LEGAL NAME]",
  address: "[REGISTERED ADDRESS]",
  email: "[CONTACT EMAIL]",
  effectiveDate: "[EFFECTIVE DATE]",
  governingLaw: "[COUNTRY OR STATE]",
  minimumAge: "[MINIMUM AGE]",
  refunds: "[REFUND POLICY]",
  billingRetention: "[BILLING RECORD RETENTION PERIOD]",
  hosting: "[HOSTING PROVIDER]",
};
export const legalReady = Object.values(legal).every((v) => !v.startsWith("["));

export const absoluteUrl = (path = "/") => `${siteConfig.url}${path}`;
