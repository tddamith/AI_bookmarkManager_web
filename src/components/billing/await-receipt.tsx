"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** PayPal can list a payment a little after approving it: re-render the page every 5 seconds, for up to a minute. */
export function AwaitReceipt() {
  const router = useRouter();
  useEffect(() => {
    let tries = 0;
    const t = setInterval(() => {
      router.refresh();
      if (++tries >= 12) clearInterval(t);
    }, 5000);
    return () => clearInterval(t);
  }, [router]);
  return null;
}
