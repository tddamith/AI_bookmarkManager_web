import type { Metadata } from "next";
import { AddonPage } from "@/components/seo/addon-page";

const title = "Chrome Add-on: AI Bookmark Manager";
const description =
  "Tidypin is a free Chrome add-on that organizes your bookmarks with AI: one-click save, automatic folders, page summaries, duplicate and dead-link cleanup.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/chrome-addon" },
  openGraph: { title, description, url: "/chrome-addon", images: ["/opengraph-image"] },
};

export default function ChromeAddon() {
  return (
    <AddonPage
      path="/chrome-addon"
      browser="Chrome"
      available
      h1="The Chrome add-on that organizes your bookmarks"
      intro="Tidypin adds one button to Chrome. Click it to save any page; AI picks the folder, writes a short summary and keeps your library free of duplicates and dead links. It also works in Edge and Brave."
      points={[
        ["Save in one click", "No folder to choose and nothing to type. The page is saved and filed for you."],
        ["AI folders and summaries", "Each bookmark lands in the right folder with a two-line summary, so you can find it again later."],
        ["Clean-up built in", "Find duplicates and dead links, and tidy your whole library in one pass."],
        ["Side panel in Chrome", "See what you already saved about the page you're on, right beside it."],
        ["Import your Chrome bookmarks", "Bring your existing bookmarks in during setup and let AI sort them."],
      ]}
      faqs={[
        ["Is the Tidypin Chrome add-on free?", "Yes. The Free plan keeps unlimited bookmarks forever. Pro adds unlimited AI, tidy-up and sync."],
        ["Does the Chrome add-on read the pages I visit?", "Only the title and URL by default. Page summaries need your opt-in."],
        ["Does it work in other browsers?", "Edge and Brave today. A Firefox add-on is coming soon."],
      ]}
      other={{ href: "/firefox-addon", label: "Firefox add-on" }}
    />
  );
}
