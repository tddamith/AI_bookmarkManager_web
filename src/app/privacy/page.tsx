import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail, LegalPage, LegalTable, type LegalSection } from "@/components/legal/legal-page";
import { legal, legalReady, links, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Tidypin collects on the website and in the browser extension, what is sent to AI and other providers, and the choices you have.",
  alternates: { canonical: "/privacy" },
  robots: { index: legalReady, follow: true },
};

// This text describes what the code does today. When data handling changes (a new provider, cookie or AI feature), change it here.
const sections: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <>
        <p>
          {siteConfig.name} is provided by {legal.company}, {legal.address} (“we”). This policy covers the {siteConfig.name} website, web
          library and browser extension. Questions go to <ContactEmail />.
        </p>
      </>
    ),
  },
  {
    id: "collect",
    title: "What we collect",
    body: (
      <>
        <ul>
          <li><strong>Account:</strong> your name and email address. A password is stored only as a salted hash. If you sign in with Google we receive your Google account ID, name, email address and profile picture address.</li>
          <li><strong>Your library:</strong> web addresses, titles, folders, tags, notes, reminders, favourite and read-later marks, and when each was saved or changed.</li>
          <li><strong>Browser bookmarks:</strong> once you sign in to the extension, it syncs the web bookmarks in that browser to your account, including ones you saved before installing {siteConfig.name}.</li>
          <li><strong>Uploaded files:</strong> a bookmarks file you upload is read in your browser. We receive the bookmarks in it, not the file.</li>
          <li><strong>Sign-ins and devices:</strong> sign-in tokens (stored as hashes), a device identifier and name, when a device was first and last used, and IP addresses used to limit abuse.</li>
          <li><strong>Activity:</strong> how many AI credits you have used, import progress, and which bookmarks you open from the web library and when.</li>
          <li><strong>Billing:</strong> your PayPal subscription ID, plan, status, dates, last payment amount and PayPal email address. We never receive your card or bank details.</li>
        </ul>
      </>
    ),
  },
  {
    id: "device",
    title: "What stays in your browser",
    body: (
      <>
        <p>The extension keeps some information only on your device, such as:</p>
        <ul>
          <li>how often you open pages you have saved, kept for 90 days;</li>
          <li>page summaries it has made, kept for up to 30 days;</li>
          <li>recent searches, settings, undo history and your sign-in token.</li>
        </ul>
        <p>Visit counts leave your device only if you turn on AI suggestions from your activity, described below.</p>
      </>
    ),
  },
  {
    id: "ai",
    title: "AI features",
    body: (
      <>
        <p>AI features in the extension send the information below through our server to Claude, a service of Anthropic.</p>
        <LegalTable
          caption="What each AI feature sends"
          head={["Feature", "When it runs", "What is sent"]}
          rows={[
            ["Page summary", "When you ask for a summary. Your browser first asks you to allow access to that site.", "The page’s title, address and up to 12,000 characters of its text."],
            ["Folder and tag suggestions", "Automatically when you open the Save screen.", "The page’s title and address, your folder names and any summary already made of that page."],
            ["Sort with AI", "When you press it.", "Bookmark titles and addresses (without the part after “?” or “#”) and folder names."],
            ["Suggestions from your activity (Pro)", "Only after you turn it on.", "Titles, sites, folders and how often you opened your saved pages."],
          ]}
        />
        <p>
          The setting “Let AI read page content” is on by default. Turn it off in the extension’s Profile screen and summaries are made on your
          device instead. The sorting applied to files you upload on the website uses simple rules on our server and sends nothing to an AI
          provider.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use information",
    body: (
      <>
        <p>We use it to:</p>
        <ul>
          <li>run your account and keep your library in step between your browser and the web;</li>
          <li>provide the features you use, including summaries, sorting and reminders;</li>
          <li>send verification codes, password resets and account messages;</li>
          <li>take payments, apply plan limits and answer support requests;</li>
          <li>protect the service from abuse and fix faults, and meet legal obligations.</li>
        </ul>
        <p>We do not sell your information or show advertising. Analytics and marketing cookies run only if you allow them (see Cookies and browser storage).</p>
        <p>Where the law requires a legal basis, we rely on our agreement with you, our legitimate interest in running a secure service, your consent for optional features, and legal obligations.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <LegalTable
          caption="Service providers"
          head={["Provider", "Purpose", "Information involved"]}
          rows={[
            ["MongoDB Atlas", "Database", "Account, library, device and billing records"],
            ["Anthropic", "AI features", "What the AI table above lists"],
            ["PayPal", "Payments", "Your subscription and the payment details you give PayPal"],
            ["Brevo", "Email", "Your email address, name and the message"],
            ["Google", "Sign-in, if you choose it", "What Google needs to sign you in"],
            ["Google", "Site icons in the web library", "Your browser asks Google for the icon of each saved site, which reveals the site’s domain and your IP address"],
            ["Google (Tag Manager)", "Website analytics and ad measurement, only if you allow them", "Cookie identifiers, pages viewed, device and browser details and approximate location"],
            ["Google Fonts", "Typefaces in the extension and emails", "Your IP address and basic request details"],
            [legal.hosting, "Hosting", "Everything the service processes, including server logs"],
          ]}
        />
        <p>
          The optional broken-link check in the extension visits your saved pages directly from your browser. We may also disclose information
          when the law requires it, or to a buyer or successor of the service, who must honour this policy.
        </p>
        <p>These providers may process information in countries other than yours.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and browser storage",
    body: (
      <>
        <p>
          The website sets the cookies it needs to work. Analytics and marketing cookies are off until you allow them in Cookie settings (in the
          footer), and you can change your choice at any time. Details are in the <Link href={links.cookies}>Cookie Policy</Link>.
        </p>
        <LegalTable
          caption="Cookies"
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
        <p>
          Your browser’s local storage also holds recent searches, display choices, undo history and sign-in retry timers. If Google sign-in is
          shown, Google may set its own cookies.
        </p>
      </>
    ),
  },
  {
    id: "permissions",
    title: "Extension permissions",
    body: (
      <>
        <ul>
          <li><strong>Bookmarks:</strong> to read, organise and sync your bookmarks.</li>
          <li><strong>Tabs, active tab and scripting:</strong> to know which page you are saving, count visits to saved pages and read a page when you ask for a summary.</li>
          <li><strong>Storage, alarms, side panel, context menu and site icons:</strong> to keep settings, sync on a schedule and show the interface.</li>
          <li><strong>Identity:</strong> for Google sign-in.</li>
          <li><strong>Access to websites (optional):</strong> asked only when a feature needs it.</li>
        </ul>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <>
        <ul>
          <li>Your account and library: while your account exists.</li>
          <li>Deleted bookmarks: removed from sync records after about 30 days.</li>
          <li>Sign-ins: up to 30 days. Email verification and reset codes expire after a few minutes.</li>
          <li>Devices: removed after 60 days without syncing, or when you remove them.</li>
          <li>AI usage counters: about three months. Payment notification IDs: 90 days.</li>
          <li>Billing records: {legal.billingRetention}.</li>
        </ul>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: <p>Passwords and sign-in tokens are stored as hashes, and the website keeps your session in a cookie that page scripts cannot read. No system is completely secure, so use a strong password that you don’t use elsewhere.</p>,
  },
  {
    id: "choices",
    title: "Your choices and rights",
    body: (
      <>
        <ul>
          <li>Edit or delete bookmarks in the extension or the web library.</li>
          <li>Turn off AI page reading, or simply don’t use the AI features.</li>
          <li>Remove synced devices and cancel Pro in <Link href={links.billing}>Plan &amp; billing</Link>.</li>
          <li>Uninstalling the extension stops syncing from that browser but keeps what is already in your account.</li>
          <li>Ask us for a copy of your information, to correct it, or to delete your account, by writing to <ContactEmail />.</li>
        </ul>
        <p>Depending on where you live you may have further rights, including the right to object, to restrict processing and to complain to your data protection authority.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>{siteConfig.name} is not meant for anyone younger than {legal.minimumAge}, and we do not knowingly collect their information.</p>,
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <p>
        We may update this policy. We will change the effective date above and tell you about important changes by email or in the service. Contact{" "}
        {legal.company} at <ContactEmail />.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={<p>What {siteConfig.name} collects, where it goes and what you can do about it.</p>}
      summary={["We only read pages you choose to save.", "We never sell your data or use it for ads.", "You can ask us to export or delete your data any time."]}
      sections={sections}
      other={{ href: links.terms, label: "Terms of Service" }}
    />
  );
}
