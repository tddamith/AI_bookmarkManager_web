import Link from "next/link";
import type { ReactNode } from "react";
import { CookieSettingsButton } from "@/components/consent/cookie-settings-button";
import { Logo } from "@/components/landing/header-hero";
import { legal, legalReady, links } from "@/lib/site";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** The contact address as a mail link, or as plain text while it is still a placeholder. */
export function ContactEmail() {
  return legal.email.startsWith("[") ? <strong className="font-medium">{legal.email}</strong> : <a href={`mailto:${legal.email}`}>{legal.email}</a>;
}

/** A small table that scrolls sideways on narrow screens instead of widening the page. */
export function LegalTable({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto" role="region" aria-label={caption} tabIndex={0}>
      <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col" className="border-b border-ink py-2 pr-4 text-[13px] font-normal text-ink-muted">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((cells, i) => (
            <tr key={i} className="border-b border-ink/20 align-top">
              {cells.map((c, j) => <td key={j} className={`py-3 pr-4 ${j === 0 ? "font-medium" : ""}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Shared frame for the Terms of Service and the Privacy Policy. */
export function SiteHeader({ other }: { other?: { href: string; label: string } }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink px-6 py-4">
      <Logo />
      {other && <Link href={other.href} className="text-sm text-ink-soft hover:text-ink">{other.label}</Link>}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink px-6 py-6">
      <nav aria-label="Footer" className="mx-auto flex w-full max-w-[760px] flex-wrap gap-6 text-sm">
        <Link href="/">Home</Link>
        <Link href={links.privacy}>Privacy Policy</Link>
        <Link href={links.terms}>Terms of Service</Link>
        <Link href={links.cookies}>Cookie Policy</Link>
        <CookieSettingsButton />
        <Link href={links.contact}>Contact</Link>
      </nav>
    </footer>
  );
}

export function LegalPage({ title, intro, summary, sections, other }: { title: string; intro: ReactNode; summary?: string[]; sections: LegalSection[]; other: { href: string; label: string } }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SiteHeader other={other} />

      <main id="main" className="mx-auto flex w-full max-w-[760px] grow flex-col gap-10 px-6 py-14">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-ink-soft">Legal —<br />Effective {legal.effectiveDate}</p>
          <h1 className="text-[clamp(40px,6vw,56px)] font-normal leading-[0.98] tracking-[-0.045em]">{title}</h1>
          <div className="text-lg leading-normal text-ink-soft">{intro}</div>
          {!legalReady && (
            <p role="note" className="border-l-2 border-ink bg-white px-3 py-2 text-sm">
              Draft — not yet in force. Details shown in [BRACKETS] are still to be filled in, and the text has not had a legal review.
            </p>
          )}
        </div>

        {summary && summary.length > 0 && (
          <section aria-labelledby="short-version" className="flex flex-col gap-3 rounded-card bg-lime p-6">
            <h2 id="short-version" className="text-sm font-normal text-ink-soft">The short version —</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-lg leading-snug tracking-[-0.01em] text-ink">
              {summary.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </section>
        )}

        <nav aria-label="On this page">
          <ol className="m-0 flex list-none flex-col border-b border-ink p-0">
            {sections.map((s, i) => (
              <li key={s.id} className="border-t border-ink">
                <a href={`#${s.id}`} className="flex min-h-11 items-center gap-4 py-2 text-[15px] no-underline hover:underline">
                  <span className="w-6 text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <p className="-mt-4 text-[15px] text-ink-muted">Questions? <Link href={links.contact} className="font-medium text-ink underline underline-offset-4">Contact us</Link></p>

        {sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className="flex scroll-mt-6 flex-col gap-4 text-base leading-relaxed text-ink-soft [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:m-0 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5"
          >
            <h2 id={`${s.id}-title`} className="border-t border-ink pt-5 text-[28px] font-normal leading-tight tracking-[-0.02em] text-ink">{s.title}</h2>
            {s.body}
          </section>
        ))}
      </main>

      <SiteFooter />
    </div>
  );
}
