import type { MetadataRoute } from "next";
import { absoluteUrl, legalReady, links } from "@/lib/site";

// Add every public route here (or fetch dynamic URLs from your DB/CMS).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date("2026-12-02"),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...["/chrome-addon", "/firefox-addon"].map((path) => ({
      url: absoluteUrl(path),
      lastModified: new Date("2026-12-03"),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: absoluteUrl(links.contact), lastModified: new Date("2026-12-03"), changeFrequency: "yearly" as const, priority: 0.4 },
    ...(legalReady ? [links.terms, links.privacy, links.cookies].map((path) => ({ url: absoluteUrl(path), changeFrequency: "yearly" as const, priority: 0.3 })) : []),
  ];
}
