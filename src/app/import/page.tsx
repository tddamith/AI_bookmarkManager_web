import type { Metadata } from "next";
import { ImportProgress } from "@/components/import/import-progress";
import { OnboardingShell } from "@/components/import/onboarding-shell";
import { resolveSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Importing",
  description: "Tidypin is sorting your bookmarks.",
  alternates: { canonical: "/import" },
  robots: { index: false, follow: false },
};

/** Rendered inside the shell's sign-in gate, so the session exists; its email tells the user which account the extension needs. */
async function Progress() {
  const session = await resolveSession();
  return <ImportProgress email={session && session !== "unavailable" ? session.email : null} />;
}

export default function ImportPage() {
  return (
    <OnboardingShell step={2} bg="bg-paper" from="/import">
      <Progress />
    </OnboardingShell>
  );
}
