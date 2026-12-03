"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { fieldInput, fieldLabel, fieldWrap } from "@/components/auth/field-styles";
import { links } from "@/lib/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const topics: [string, string][] = [
  ["account", "Help with my account"],
  ["billing", "Billing and plans"],
  ["privacy", "Privacy and data"],
  ["press", "Press and partnerships"],
  ["other", "Something else"],
];
type Field = "name" | "email" | "message";

/** "Send us a message" form (canvas artboard "Web · Contact"). Posts to /api/contact, which forwards to the API. */
export function ContactForm() {
  const id = useId();
  const [v, setV] = useState({ name: "", email: "", topic: "account", message: "", website: "" });
  const [error, setError] = useState<{ field?: Field; message: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => { setV((s) => ({ ...s, [k]: e.target.value })); setError(null); };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (!v.name.trim()) return setError({ field: "name", message: "Please enter your name." });
    if (!EMAIL.test(v.email.trim())) return setError({ field: "email", message: "Enter a valid email address so we can reply." });
    if (v.message.trim().length < 10) return setError({ field: "message", message: "Please write a little more so we can help (at least 10 characters)." });
    setBusy(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(v) });
      const data = (await res.json().catch(() => ({}))) as { message?: string; field?: Field };
      if (res.ok) { setSent(true); return; }
      setError({ field: data.field, message: data.message ?? "We couldn't send your message. Please try again." });
    } catch {
      setError({ message: "We couldn't reach the server. Check your connection and try again." });
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div role="status" className="flex w-full max-w-[460px] flex-col gap-5">
        <svg width="72" height="72" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#111111" /><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#D4FA1E" strokeWidth="1.6" /></svg>
        <h2 className="text-4xl font-normal leading-[1.04] tracking-[-0.035em]">Message sent.</h2>
        <p className="text-lg leading-normal text-ink-muted">Thanks, {v.name.trim().split(" ")[0]}. We read every message and will reply to {v.email.trim()}.</p>
        <p className="border-t border-ink pt-4 text-[15px] text-ink-muted">
          Looking for a quick answer? <Link href="/#faq" className="font-medium text-ink">Read the FAQ</Link>
        </p>
      </div>
    );
  }

  const errId = `${id}-err`;
  const invalid = (f: Field) => error?.field === f;
  return (
    <form onSubmit={onSubmit} noValidate aria-busy={busy} className="flex w-full max-w-[460px] flex-col gap-5">
      <h2 className="text-4xl font-normal leading-[1.04] tracking-[-0.035em]">Send us a message</h2>

      <div className={fieldWrap}>
        <label htmlFor={`${id}-name`} className={fieldLabel}>Name —</label>
        <input id={`${id}-name`} type="text" autoComplete="name" maxLength={80} placeholder="Your name" value={v.name} onChange={set("name")} disabled={busy}
          aria-invalid={invalid("name")} aria-describedby={invalid("name") ? errId : undefined} className={fieldInput} />
      </div>
      <div className={fieldWrap}>
        <label htmlFor={`${id}-email`} className={fieldLabel}>Email —</label>
        <input id={`${id}-email`} type="email" autoComplete="email" inputMode="email" maxLength={254} placeholder="you@example.com" value={v.email} onChange={set("email")} disabled={busy}
          aria-invalid={invalid("email")} aria-describedby={invalid("email") ? errId : undefined} className={fieldInput} />
      </div>
      <div className={fieldWrap}>
        <label htmlFor={`${id}-topic`} className={fieldLabel}>Topic —</label>
        <select id={`${id}-topic`} value={v.topic} onChange={set("topic")} disabled={busy} className={`${fieldInput} cursor-pointer appearance-none`}>
          {topics.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>
      <div className={fieldWrap}>
        <label htmlFor={`${id}-msg`} className={fieldLabel}>Message —</label>
        <textarea id={`${id}-msg`} rows={5} maxLength={4000} placeholder="How can we help?" value={v.message} onChange={set("message")} disabled={busy}
          aria-invalid={invalid("message")} aria-describedby={invalid("message") ? errId : undefined}
          className="resize-y border-0 bg-transparent px-0 pb-0 pt-1.5 text-[17px] leading-normal text-ink outline-none placeholder:text-[#6B6B6B] disabled:text-[#A3A3A3]" />
      </div>
      {/* honeypot: hidden from people and screen readers; bots that fill it are ignored by the API */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></label>
      </div>

      {error && (
        <p id={errId} role="alert" className="flex items-center gap-2 text-sm text-[#C92A2A]">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#C92A2A" /><path d="M12 6v8M12 17v1" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" /></svg>
          {error.message}
        </p>
      )}
      <button type="submit" disabled={busy}
        className="flex h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-pill bg-ink text-[17px] font-medium text-white transition-colors hover:bg-ink-muted disabled:cursor-not-allowed disabled:bg-[#D9D9D5] disabled:text-[#8A8A8A]">
        {busy ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />Sending…</> : "Send message"}
      </button>
      <p className="text-[13px] leading-normal text-ink-muted">We use your details only to reply. See our <Link href={links.privacy} className="underline underline-offset-4">Privacy Policy</Link>.</p>
      <p className="border-t border-ink pt-4 text-[15px] text-ink-muted">Looking for a quick answer? <Link href="/#faq" className="font-medium text-ink">Read the FAQ</Link></p>
    </form>
  );
}
