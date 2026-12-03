import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";
import { confirmSubscription, siteOrigin } from "@/lib/billing";
import { links } from "@/lib/site";

/**
 * PayPal sends the buyer here after approving (?subscription_id=…) or abandoning (?cancelled=1) checkout.
 * The query string is only a hint: the API fetches the subscription from PayPal and checks it belongs to this account
 * before Pro is granted. A confirmed payment lands on the success page; every other outcome (including a monthly/yearly switch,
 * which charges nothing today) lands on Plan & billing.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = siteOrigin(request);
  const go = (path: string) => {
    const res = NextResponse.redirect(new URL(path, origin), 303);
    res.headers.set("cache-control", "no-store");
    return res;
  };
  const to = (outcome: string) => go(`${links.billing}?checkout=${outcome}`);

  if (url.searchParams.get("cancelled") === "1") return to("cancelled");
  const sid = url.searchParams.get("subscription_id") ?? "";
  if (!/^[A-Za-z0-9-]{5,64}$/.test(sid)) return to("failed");
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.redirect(new URL(`/signin?next=${encodeURIComponent("/account/billing?checkout=pending")}`, origin), 303);

  try {
    const r = await confirmSubscription({ token, request }, sid);
    if (r.status === 401) return NextResponse.redirect(new URL(`/signin?next=${encodeURIComponent("/account/billing?checkout=pending")}`, origin), 303);
    if (!r.ok) return to(r.data.error === "not_yours" ? "mismatch" : "pending");
    const pro = r.data.subscription?.pro === true && r.data.paypalStatus === "ACTIVE";
    if (!pro) return to("pending");
    return url.searchParams.get("change") === "1" ? to("changed") : go(links.paymentSuccess);
  } catch {
    return to("pending");
  }
}
