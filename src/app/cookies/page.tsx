import type { Metadata } from "next";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/consent/cookie-settings-button";
import { ContactEmail, LegalPage, LegalTable, type LegalSection } from "@/components/legal/legal-page";
import { legalReady, links, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Which cookies Tidypin uses on its website, why, how long they last and how to change your cookie choices at any time.",
  alternates: { canonical: "/cookies" },
  robots: { index: legalReady, follow: true },
};

// This text describes what the code does today. When a cookie or provider changes, change it here and in the Privacy Policy.
const sections: LegalSection[] = [
  {
    id: "what",
    title: "What cookies are",
    body: (
      <p>
        Cookies are small text files a website saves in your browser. They keep you signed in, remember choices and, if you allow it, help us
        understand how the site is used. This policy covers the {siteConfig.name} website. The{" "}
        <Link href={links.privacy}>Privacy Policy</Link> explains the rest of the information we handle.
      </p>
    ),
  },
  {
    id: "choices",
    title: "Your choices",
    body: (
      <>
        <p>
          Essential cookies are always on. Analytics and marketing cookies stay off until you turn them on, and nothing is set for them
          before you choose. You can change your mind at any time, and turning a category off stops it from then on.
        </p>
        <p><CookieSettingsButton className="font-medium underline underline-offset-4">Open cookie settings</CookieSettingsButton></p>
        <p>You can also block or delete cookies in your browser settings, but the site may then not keep you signed in.</p>
      </>
    ),
  },
  {
    id: "essential",
    title: "Essential cookies",
    body: (
      <>
        <p>These are needed for sign-in, security and remembering your choices. We don’t ask for consent for them.</p>
        <LegalTable
          caption="Essential cookies"
          head={["Cookie", "Purpose", "Lasts"]}
          rows={[
            ["tidypin_session", "Keeps you signed in", "30 days, or until you close the browser if you don’t choose to stay signed in"],
            ["tidypin_consent", "Remembers your cookie choices", "1 year"],
            ["tidypin_plan", "Remembers that an account has chosen a plan", "1 year"],
            ["tidypin_onboarded", "Remembers that you have seen the setup screen", "1 year"],
            ["tidypin_folders_open", "Remembers whether the folder list is open", "1 year"],
            ["tidypin_sidebar_entered", "Plays the sidebar animation once", "Until you close the browser"],
            ["tidypin_oauth, tidypin_gnonce", "Secure Google sign-in", "Up to 10 minutes"],
          ]}
        />
      </>
    ),
  },
  {
    id: "analytics",
    title: "Analytics cookies",
    body: (
      <>
        <p>
          With your permission we use Google Tag Manager to run analytics that show which pages help people and where they get stuck. The
          statistics are used to improve the site, not to identify you. Cookies set by these tags are named by Google (for example{" "}
          <strong>_ga</strong>) and last up to two years. With Analytics off, no analytics tags run.
        </p>
      </>
    ),
  },
  {
    id: "marketing",
    title: "Marketing cookies",
    body: (
      <p>
        Marketing cookies measure how our own ads on other websites perform. They are off unless you turn them on, and we don’t sell your
        information. With Marketing off, no advertising cookies are set and nothing is shared for advertising.
      </p>
    ),
  },
  {
    id: "storage",
    title: "Browser storage and other providers",
    body: (
      <p>
        Your browser’s local storage also holds recent searches, display choices, undo history and sign-in retry timers; it stays on your
        device. If Google sign-in is shown, Google may set its own cookies, which are governed by Google’s policies.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: <p>Questions about cookies go to <ContactEmail />. We may update this policy and will change the effective date above when we do.</p>,
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro={<p>Which cookies {siteConfig.name} uses, why, and how to change your choices.</p>}
      summary={["Essential cookies only, unless you say yes.", "No ad tracking by default.", "Change your mind any time in Cookie settings."]}
      sections={sections}
      other={{ href: links.privacy, label: "Privacy Policy" }}
    />
  );
}
