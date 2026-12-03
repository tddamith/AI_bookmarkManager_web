import Link from "next/link";
import { Logo } from "@/components/landing/header-hero";
import { JsonLd } from "@/components/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { absoluteUrl, links, siteConfig } from "@/lib/site";

export type AddonPageProps = {
  path: string;
  browser: string;
  available: boolean;
  h1: string;
  intro: string;
  points: [string, string][];
  faqs: [string, string][];
  other: { href: string; label: string };
};

/** Keyword landing page for a browser add-on ("Chrome add-on", "Firefox add-on"). Server-rendered, one h1. */
export function AddonPage({ path, browser, available, h1, intro, points, faqs, other }: AddonPageProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: `${siteConfig.name} for ${browser}`,
        url: absoluteUrl(path),
        applicationCategory: "BrowserApplication",
        operatingSystem: browser,
        description: intro,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: `${browser} add-on`, item: absoluteUrl(path) },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink px-6 py-4">
        <Logo />
        <nav aria-label="Main" className="flex gap-6 text-sm">
          <Link href={other.href} className="text-ink-soft hover:text-ink">{other.label}</Link>
          <Link href={links.signin} className="text-ink-soft hover:text-ink">Sign in</Link>
        </nav>
      </header>

      <main id="main" className="mx-auto flex w-full max-w-[760px] grow flex-col gap-10 px-6 py-14">
        <div className="flex flex-col gap-5">
          <p className="text-sm text-ink-soft">{browser} add-on —<br />{available ? "Free to install" : "Coming soon"}</p>
          <h1 className="text-[clamp(40px,6vw,64px)] font-normal leading-[0.98] tracking-[-0.045em]">{h1}</h1>
          <p className="text-lg leading-normal text-ink-soft">{intro}</p>
          <div className="flex flex-wrap gap-3">
            {available ? (
              <ButtonLink href={links.install}>Add to {browser} — it&apos;s free</ButtonLink>
            ) : (
              <ButtonLink href={links.signup}>Create a free account</ButtonLink>
            )}
          </div>
        </div>

        <section aria-labelledby="why" className="flex flex-col gap-4">
          <h2 id="why" className="border-t border-ink pt-5 text-[28px] font-normal leading-tight tracking-[-0.02em]">What the {browser} add-on does</h2>
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {points.map(([t, d]) => (
              <li key={t} className="text-base leading-relaxed text-ink-soft"><strong className="font-medium text-ink">{t}.</strong> {d}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="faq" className="flex flex-col gap-4">
          <h2 id="faq" className="border-t border-ink pt-5 text-[28px] font-normal leading-tight tracking-[-0.02em]">Questions</h2>
          {faqs.map(([q, a]) => (
            <div key={q} className="flex flex-col gap-1">
              <h3 className="text-lg font-medium">{q}</h3>
              <p className="m-0 text-base leading-relaxed text-ink-soft">{a}</p>
            </div>
          ))}
        </section>
      </main>
      <JsonLd data={jsonLd} />
    </div>
  );
}
