import type { Metadata } from "next";
import { AddonPage } from "@/components/seo/addon-page";

const title = "Firefox Add-on: AI Bookmark Manager";
const description =
  "The Tidypin Firefox add-on is coming soon: save a page in one click and let AI file it, summarize it and clean up duplicates. Start free in Chrome today.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/firefox-addon" },
  openGraph: { title, description, url: "/firefox-addon", images: ["/opengraph-image"] },
};

export default function FirefoxAddon() {
  return (
    <AddonPage
      path="/firefox-addon"
      browser="Firefox"
      available={false}
      h1="The Firefox add-on for AI bookmarks, coming soon"
      intro="We're bringing Tidypin to Firefox. Create a free account now and your library will be waiting for you in Firefox when the add-on launches. The Chrome add-on is available today."
      points={[
        ["One-click save", "Save any page from the Firefox toolbar and let AI choose the folder."],
        ["AI summaries", "A short summary on every bookmark, so you remember why you saved it."],
        ["Clean-up built in", "Find duplicates and dead links and tidy everything in one pass."],
        ["One library everywhere", "Your bookmarks sync between Chrome and Firefox through your Tidypin account."],
      ]}
      faqs={[
        ["When will the Firefox add-on launch?", "Soon. Create a free account and you'll be first to know."],
        ["Can I use Tidypin in Firefox today?", "Not yet. The Chrome add-on works now, and also in Edge and Brave."],
      ]}
      other={{ href: "/chrome-addon", label: "Chrome add-on" }}
    />
  );
}
