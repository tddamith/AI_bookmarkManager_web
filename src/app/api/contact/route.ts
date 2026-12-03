import { NextResponse } from "next/server";
import { authApiUrl } from "@/lib/auth";
import { backendFetch, jsonError, readJson, unreachable } from "@/lib/backend";

/**
 * POST /api/contact — the website contact form.
 * Backend: POST {AUTH_API_URL}/contact {name, email, topic, message, website}
 *   → 200 {ok} | 400 bad_name | bad_email | bad_message | 429 rate_limited | 502 send_failed
 */
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const TOPICS = ["account", "billing", "privacy", "press", "other"];

export async function POST(request: Request) {
  const body = await readJson<{ name: string; email: string; topic: string; message: string; website: string }>(request);
  if (!body) return jsonError("Something went wrong with that message. Please try again.", 400);
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  const topic = TOPICS.includes(String(body.topic)) ? String(body.topic) : "other";
  if (!name) return jsonError("Please enter your name.", 400, { field: "name" });
  if (!EMAIL.test(email)) return jsonError("Enter a valid email address so we can reply.", 400, { field: "email" });
  if (message.length < 10) return jsonError("Please write a little more so we can help (at least 10 characters).", 400, { field: "message" });

  if (!authApiUrl()) return jsonError("Messages can't be sent right now. Please try again later.", 503);
  try {
    const res = await backendFetch("/contact", {
      request,
      body: { name: name.slice(0, 80), email: email.slice(0, 254), topic, message: message.slice(0, 4000), website: String(body.website ?? "") },
    });
    if (res.ok) return NextResponse.json({ ok: true }, { headers: { "cache-control": "no-store" } });
    if (res.data.error === "rate_limited") return jsonError("You've sent a few messages already. Please try again later.", 429);
    if (res.status === 400) return jsonError("Please check your details and try again.", 400);
    return jsonError("We couldn't send your message. Please try again in a moment.", 502);
  } catch {
    return unreachable();
  }
}
