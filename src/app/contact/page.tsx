import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { SiteFooter, SiteHeader } from "@/components/legal/legal-page";
import { contactInfo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions, bugs or ideas for Tidypin? Send a message and a real person will reply within two working days.",
  alternates: { canonical: "/contact" },
};

const shown = ([
  ["Support —", contactInfo.support],
  ["Privacy —", contactInfo.privacy],
  ["Press —", contactInfo.press],
] as const).filter(([, email]) => !email.startsWith("["));

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SiteHeader other={{ href: "/", label: "Home" }} />
      <main id="main" className="flex grow flex-wrap">
        <section className="relative flex min-w-0 flex-[1_1_480px] flex-col gap-5 overflow-hidden border-r border-ink bg-lime px-6 py-16 max-sm:border-r-0 sm:px-14 sm:py-[72px]">
          <p className="text-sm text-ink-soft">Contact —<br />We read every message</p>
          <h1 className="text-[clamp(48px,7vw,72px)] font-normal leading-[0.98] tracking-[-0.045em]">Get in touch.</h1>
          <p className="max-w-[420px] text-lg leading-normal text-ink-soft">
            Questions, bugs or ideas for Tidypin? Send a note and a real person will reply within {contactInfo.replyDays} working days.
          </p>
          {shown.length > 0 && (
            <dl className="mt-2 flex max-w-[420px] flex-col border-b border-ink">
              {shown.map(([label, email]) => (
                <div key={label} className="flex flex-col gap-1 border-t border-ink py-4">
                  <dt className="text-[13px] text-ink-soft">{label}</dt>
                  <dd className="m-0 text-xl tracking-[-0.02em]"><a href={`mailto:${email}`}>{email}</a></dd>
                </div>
              ))}
            </dl>
          )}
          <div aria-hidden="true" className="relative -mx-6 mt-3 min-h-28 grow overflow-hidden border-t border-ink sm:-mx-14">
            <svg className="absolute inset-0 block size-full">
              <defs>
                <pattern id="tp-contact" width="176" height="180" patternUnits="userSpaceOnUse">
                  <path d="M16 16H116V71M126 16L166 66M104 106H204V161M214 106L254 156M-72 106H28V161M38 106L78 156" fill="none" stroke="#111111" strokeWidth="1" strokeLinecap="square" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#tp-contact)" />
            </svg>
          </div>
        </section>
        <section className="flex min-w-0 flex-[1_1_440px] justify-center px-6 py-16 sm:py-[72px]">
          <ContactForm />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
