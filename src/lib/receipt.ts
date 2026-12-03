import "server-only";
import { getOverview, paymentHistory } from "@/lib/billing";
import type { Payment, SubscriptionState } from "@/lib/plans";

const DAY = 24 * 3600 * 1000;

export type Receipt = {
  subscription: SubscriptionState;
  /** The completed PayPal transaction for the current subscription. null until PayPal lists it (that can take a little while). */
  payment: Payment | null;
  /** What was charged, from the transaction or else the subscription's own record. null: nothing charged on this subscription yet. */
  charge: { amount: string; currency: string; time: string | null } | null;
  /** Renewal bought while the old period is still running: the first charge waits until `subscription.renews`. */
  deferred: boolean;
};

/**
 * The latest payment on the account's current subscription. The subscription's `lastPayment` can still describe the previous
 * subscription (renewal after a cancellation), so it only counts when it is no older than this subscription's start.
 */
export async function getReceipt(token: string, subscription: SubscriptionState): Promise<Receipt> {
  const payments = await paymentHistory({ token })
    .then((r) => (r.ok && Array.isArray(r.data.payments) ? r.data.payments : []))
    .catch(() => []);
  // The API lists payments newest first.
  const payment = payments.find((p) => p.subscriptionId === subscription.subscriptionId && p.status === "COMPLETED") ?? null;

  const started = Date.parse(subscription.startedAt ?? "");
  const last = subscription.lastPayment;
  const lastIsCurrent = last && !(Date.parse(last.time ?? "") < started - DAY);
  const charge = payment?.amount
    ? { amount: payment.amount, currency: payment.currency ?? "USD", time: payment.time }
    : lastIsCurrent ? last : null;

  return { subscription, payment, charge, deferred: !charge && started > Date.now() + 3600 * 1000 };
}

/** Overview + receipt for a signed-in account that has just paid; null when there is no active, renewing Pro subscription. */
export async function getPaidAccount(token: string) {
  const overview = await getOverview(token);
  const s = overview?.subscription;
  if (!overview || !s?.pro || !s.autoRenew) return null;
  return { catalog: overview.catalog, ...(await getReceipt(token, s)) };
}
