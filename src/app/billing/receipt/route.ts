import { jsonError, unreachable } from "@/lib/backend";
import { formatDate, formatMoney } from "@/lib/plans";
import { getPaidAccount } from "@/lib/receipt";
import { receiptPdf } from "@/lib/receipt-pdf";
import { resolveSession } from "@/lib/session";

/** GET — the PDF receipt for the latest payment on the signed-in account's current subscription. */
export async function GET() {
  const session = await resolveSession();
  if (session === "unavailable") return unreachable();
  if (!session) return jsonError("Please sign in.", 401);

  let account;
  try {
    account = await getPaidAccount(session.token);
  } catch {
    return unreachable();
  }
  const payment = account?.payment;
  if (!account || !payment) return jsonError("Your receipt isn't ready yet. Try again in a few minutes.", 404);

  const { subscription: s } = account;
  const pdf = receiptPdf({
    title: "Payment receipt",
    rows: [
      ["Receipt no.", payment.id],
      ["Date", formatDate(payment.time)],
      ["Plan", `Tidypin Pro · ${s.billing === "monthly" ? "Monthly" : "Yearly"}`],
      ["Amount paid", `${formatMoney(payment.amount, payment.currency ?? account.catalog.currency)} ${payment.currency ?? account.catalog.currency}`],
      ["Paid with", s.payerEmail ? `PayPal · ${s.payerEmail}` : "PayPal"],
      ["Tidypin account", session.email ?? "-"],
    ],
    note: "Thank you for your payment.",
  });
  return new Response(pdf, {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": `attachment; filename="tidypin-receipt-${payment.id.replace(/[^A-Za-z0-9-]/g, "")}.pdf"`,
      "cache-control": "private, no-store",
    },
  });
}
