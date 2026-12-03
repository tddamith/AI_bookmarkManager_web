import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

const disallow = ["/api/", "/dashboard/", "/account/", "/billing/"];
// AI search and assistant crawlers: allowed explicitly so the add-on can be found and cited in AI answers.
const aiBots = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", // OpenAI
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai", // Anthropic
  "PerplexityBot", "Perplexity-User", // Perplexity
  "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot", "Bytespider", "meta-externalagent", "cohere-ai", "DuckAssistBot", "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: aiBots, allow: ["/", "/llms.txt", "/chrome-addon", "/firefox-addon"], disallow },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
