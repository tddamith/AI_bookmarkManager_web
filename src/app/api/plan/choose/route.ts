import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { PLAN_COOKIE, addAccount, isSecureRequest } from "@/lib/auth";
import { markPlanChosen } from "@/lib/auth-store";
import { busy } from "@/lib/backend";
import { resolveSession } from "@/lib/session";

/** Records that the user has picked the Free plan (or chosen to decide later), so verification no longer sends them to /plans. */
export async function POST(request: Request) {
  const session = await resolveSession();
  if (session === "unavailable") return busy();
  if (!session) return NextResponse.json({ message: "Please sign in." }, { status: 401 });
  await markPlanChosen(session.userId);
  const res = NextResponse.json({ ok: true });
  // Per-browser fallback for external backends that don't store it.
  const chosen = addAccount((await cookies()).get(PLAN_COOKIE)?.value, session.userId);
  res.cookies.set(PLAN_COOKIE, chosen, { httpOnly: true, sameSite: "lax", secure: isSecureRequest(request), path: "/", maxAge: 60 * 60 * 24 * 365 });
  return res;
}
