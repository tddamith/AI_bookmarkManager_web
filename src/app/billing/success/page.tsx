import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AwaitReceipt } from "@/components/billing/await-receipt";
import { Logo } from "@/components/landing/header-hero";
import { ArrowRight, CheckCircle } from "@/components/ui/icons";
import { ServiceUnavailable } from "@/components/ui/service-unavailable";
import { formatDate, formatMoney, planOf, proFeatureList } from "@/lib/plans";
import { getPaidAccount } from "@/lib/receipt";
import { resolveSession } from "@/lib/session";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Payment successful",
  description: "Your Tidypin Pro payment went through. See your receipt and what is now unlocked.",
  alternates: { canonical: links.paymentSuccess },
  robots: { index: false, follow: false },
};

const button = "flex items-center justify-center gap-2.5 rounded-pill font-medium no-underline transition-colors";

// Shown at links.paymentSuccess: next.config.ts rewrites that URL to this route.

/** The receipt column. Only an account with an active, renewing Pro subscription sees it; anyone else goes to Plan & billing. */
async function Receipt() {
  const session = await resolveSession();
  if (session === "unavailable") return <ServiceUnavailable />;
  if (!session) redirect(`/signin?next=${encodeURIComponent(links.paymentSuccess)}`);
  if (!session.verified) redirect("/verify");

  let account;
  try {
    account = await getPaidAccount(session.token);
  } catch {
    return <ServiceUnavailable />;
  }
  if (!account) redirect(links.billing);

  const { subscription: s, catalog, payment, charge, deferred } = account;
  const processing = "Processing…";
  const rows: [string, string][] = [
    ["Plan", `Tidypin Pro · ${s.billing === "monthly" ? "Monthly" : "Yearly"}`],
    ["Amount", charge ? formatMoney(charge.amount, charge.currency) : deferred ? "Nothing charged today" : processing],
    ["Paid with", s.payerEmail ? `PayPal · ${s.payerEmail}` : "PayPal"],
    ["Date", charge ? formatDate(charge.time) : deferred ? "—" : processing],
    [deferred ? "First payment" : "Next renewal", formatDate(s.renews)],
    ["Receipt", payment ? `#${payment.id}` : deferred ? "After your first payment" : processing],
  ];

  return (
    <>
      <svg width="80" height="80" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="11" className="fill-ink" />
        <path d="M7 12.5l3.2 3.2L17 9" className="fill-none stroke-lime" strokeWidth="1.6" />
      </svg>
      <h2 className="text-[44px] font-normal leading-[1.02] tracking-[-0.035em]">
        {deferred ? "Pro renewed." : "Payment successful."}
      </h2>
      <dl className="m-0 rounded-[22px] border border-ink bg-white px-[22px] py-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-ink/15 py-3 text-[15px] last:border-b-0">
            <dt className="shrink-0 text-ink-muted">{label} —</dt>
            <dd className={`m-0 min-w-0 text-right [overflow-wrap:anywhere] ${label === "Amount" ? "font-medium" : ""}`}>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-2.5">
        <p className="text-xs text-ink-muted">Now unlocked —</p>
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
          {proFeatureList(planOf(catalog, "pro")).map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-[15px]">
              <span className="flex shrink-0"><CheckCircle size={18} /></span>
              {f}
            </li>
          ))}
        </ul>
      </div>

      <Link href={links.app} className={`${button} h-14 bg-ink text-[17px] text-white hover:bg-ink-muted`}>
        Go to my library <ArrowRight />
      </Link>
      {payment ? (
        // A file download, so a plain anchor: next/link would try to prefetch and route to it.
        <a href="/billing/receipt" download className={`${button} h-[52px] border-[1.5px] border-ink text-base text-ink hover:bg-white`}>
          Download receipt (PDF)
        </a>
      ) : !deferred ? (
        <>
          <button type="button" disabled className={`${button} h-[52px] cursor-wait border-[1.5px] border-dashed border-ink-muted text-base text-ink-muted`}>
            Preparing your receipt…
          </button>
          <AwaitReceipt />
        </>
      ) : null}
      <p className="text-[13px] leading-normal text-ink-muted">
        {deferred ? "PayPal emails a receipt after each payment" : `PayPal emails your receipt to ${s.payerEmail ?? "your PayPal address"}`}. Manage your
        plan or cancel any time in <Link href={links.billing} className="underline">Plan &amp; billing</Link>.
      </p>
    </>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink px-6 py-4">
        <Logo />
        <span className="text-sm text-ink-muted">Payment · done</span>
      </header>

      <div className="flex grow flex-wrap">
        <section aria-labelledby="success-title" className="relative flex min-w-0 flex-[1_1_480px] flex-col gap-6 overflow-hidden border-r border-ink bg-lime px-6 pt-16 sm:px-14">
          <svg width="300" height="150" viewBox="0 0 300 150" className="absolute right-10 top-12 hidden sm:block" aria-hidden="true">
            <path d="M0 0H200V110M220 0L300 100" className="fill-none stroke-ink" strokeWidth="1" />
          </svg>
          <p className="text-sm text-ink-soft">Payment complete —<br />Welcome to Pro</p>
          <h1 id="success-title" className="max-w-[520px] text-[clamp(44px,6vw,64px)] font-normal leading-[0.98] tracking-[-0.045em]">You’re Pro.</h1>
          <p className="max-w-[420px] text-lg leading-normal text-ink-soft">
            Thanks for upgrading. Every Pro feature is on now, in the popup, the side panel and the web portal.
          </p>
          <div aria-hidden="true" className="relative -mx-6 mt-2 min-h-24 grow overflow-hidden border-t border-ink sm:-mx-14">
            <svg className="absolute inset-0 size-full">
              <defs>
                <pattern id="tp-payment-success" width="176" height="180" patternUnits="userSpaceOnUse">
                  <path
                    d="M16 16H116V71M126 16L166 66M104 106H204V161M214 106L254 156M-72 106H28V161M38 106L78 156"
                    className="fill-none stroke-ink" strokeWidth="1" strokeLinecap="square"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#tp-payment-success)" />
            </svg>
          </div>
        </section>

        <main id="main" className="flex min-w-0 flex-[1_1_440px] justify-center px-6 py-16">
          <div className="flex w-full max-w-[440px] flex-col gap-[18px]">
            <Suspense fallback={<p className="text-sm text-ink-muted">Loading your receipt…</p>}>
              <Receipt />
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  );
}
