import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail, LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { formatPrice, PRICING } from "@/config/pricing";
import { legal, legalReady, links, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using Tidypin on the web and in the browser extension: accounts, your bookmarks, AI features, Pro billing and cancelling.",
  alternates: { canonical: "/terms" },
  robots: { index: legalReady, follow: true },
};

const { pro, free } = PRICING;
const proPrice = `${formatPrice(pro.yearlyPrice)} a year${pro.monthlyPrice != null ? ` or ${formatPrice(pro.monthlyPrice)} a month` : ""}`;

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "This agreement",
    body: (
      <p>
        These terms are an agreement between you and {legal.company}, {legal.address} (“we”), for the use of the {siteConfig.name} website, web
        library and browser extension. By creating an account or using the service you accept them. Our{" "}
        <Link href={links.privacy}>Privacy Policy</Link> explains how we handle information.
      </p>
    ),
  },
  {
    id: "account",
    title: "Your account",
    body: (
      <ul>
        <li>You must be at least {legal.minimumAge} and able to enter into this agreement.</li>
        <li>Give accurate details and keep your password and devices secure.</li>
        <li>You are responsible for what happens under your account. Tell us promptly if someone else gets access.</li>
      </ul>
    ),
  },
  {
    id: "content",
    title: "Your bookmarks and content",
    body: (
      <p>
        Your bookmarks, notes and tags remain yours. You give us permission to store, copy, process and display them only as needed to provide the
        service, for example to sync, search, sort and summarise them. You are responsible for having the right to save and process what you add.
      </p>
    ),
  },
  {
    id: "sync",
    title: "Sync and your browser",
    body: (
      <ul>
        <li>Once you sign in to the extension, bookmarks sync between that browser and your account.</li>
        <li>Adding, moving, renaming or deleting a synced bookmark in one place makes the same change in the others.</li>
        <li>Signing in to a different account in the same browser can copy that browser’s bookmarks into it.</li>
        <li>Keep your own backup. Your browser can export bookmarks to a file.</li>
      </ul>
    ),
  },
  {
    id: "ai",
    title: "AI features",
    body: (
      <p>
        Summaries, folder suggestions and tags are generated automatically and can be incomplete or wrong. Check anything important against the
        original page. Plans include a monthly number of AI credits, shown on the plans page; unused credits do not carry over.
      </p>
    ),
  },
  {
    id: "billing",
    title: "Plans, payment and cancelling",
    body: (
      <ul>
        <li>The Free plan costs {formatPrice(free.price)} and includes {free.aiSuggestionsPerMonth} AI credits a month and {free.devices} synced {free.devices === 1 ? "device" : "devices"}.</li>
        <li>Pro costs {proPrice}. The price shown at checkout applies, plus any taxes stated there.</li>
        <li>Pro is paid through PayPal and renews automatically each billing period until you cancel.</li>
        <li>Cancel at any time in <Link href={links.billing}>Plan &amp; billing</Link> or in PayPal. Renewal stops and Pro stays on until the end of the period you have paid for.</li>
        <li>If a renewal payment fails, Pro may continue for a short grace period and then the account moves to Free.</li>
        <li>We will tell you in advance of any price change to your subscription, so you can cancel before it applies.</li>
        <li>Refunds: {legal.refunds}. This does not limit refund rights you have by law.</li>
      </ul>
    ),
  },
  {
    id: "use",
    title: "Acceptable use",
    body: (
      <>
        <p>You may not:</p>
        <ul>
          <li>use the service to break the law or infringe anyone’s rights;</li>
          <li>attack, overload or probe it, or access other people’s accounts or data;</li>
          <li>get around plan, device or usage limits, or automate use in a way that abuses them;</li>
          <li>resell the service or pass off its output as a service of your own.</li>
        </ul>
      </>
    ),
  },
  {
    id: "third",
    title: "Other services and websites",
    body: <p>The service relies on other providers, such as PayPal, Google and Anthropic, and links to websites you save. We are not responsible for those websites, and the providers’ own terms may apply to your use of them.</p>,
  },
  {
    id: "changes-service",
    title: "Availability and changes",
    body: <p>We work to keep the service available but do not promise it will always be uninterrupted or free of faults. We may change or retire features. If we make a change that seriously reduces what you have paid for, we will tell you and you may cancel.</p>,
  },
  {
    id: "ending",
    title: "Ending your account",
    body: (
      <p>
        You may stop using the service at any time and ask us to delete your account at <ContactEmail />. Cancel Pro first so it does not renew. We
        may suspend or close an account that breaks these terms or puts the service or others at risk, and will explain why where we can.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimers",
    body: <p>To the extent the law allows, the service is provided “as is” and “as available”, without warranties of any kind. Nothing in these terms removes rights that consumers have by law.</p>,
  },
  {
    id: "liability",
    title: "Limit of liability",
    body: <p>To the extent the law allows, we are not liable for indirect or consequential loss, or for lost profits or data. Our total liability for any claim about the service is limited to the amount you paid us in the 12 months before the claim. This does not limit liability that cannot be limited by law.</p>,
  },
  {
    id: "law",
    title: "Governing law",
    body: <p>These terms are governed by the law of {legal.governingLaw}, and its courts handle disputes, unless the law where you live gives you the right to use your local courts or rules.</p>,
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <p>
        We may update these terms. We will change the effective date above and give notice of important changes; continuing to use the service after
        they take effect means you accept them. Contact us at <ContactEmail />.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={<p>The rules for using {siteConfig.name}, in plain language.</p>}
      summary={["Your bookmarks stay yours.", "Free is free; Pro renews until you cancel.", "AI suggestions can be wrong, so you stay in control."]}
      sections={sections}
      other={{ href: links.privacy, label: "Privacy Policy" }}
    />
  );
}
