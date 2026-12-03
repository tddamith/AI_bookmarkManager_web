"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

/**
 * Shown by signed-in pages when the account server doesn't answer. Redirecting to sign-in here would be wrong: the session
 * cookie is untouched and may well still be valid. "Try again" re-renders the current page on the server.
 */
export function ServiceUnavailable() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <div role="alert" className="flex w-full flex-col items-start gap-4 rounded-card border-[1.5px] border-ink bg-white p-8">
      <h1 className="text-4xl font-normal leading-[1.04] tracking-[-0.035em]">We can&apos;t reach the server.</h1>
      <p className="text-base leading-normal text-ink-muted">You haven&apos;t been signed out. Wait a moment, then try again.</p>
      <button
        type="button"
        onClick={() => startTransition(() => router.refresh())}
        disabled={pending}
        aria-busy={pending}
        className="inline-flex h-[54px] cursor-pointer items-center justify-center rounded-pill bg-ink px-7 text-base font-medium text-white transition-colors hover:bg-ink-muted disabled:cursor-wait disabled:bg-disabled"
      >
        {pending ? "Trying…" : "Try again"}
      </button>
    </div>
  );
}
