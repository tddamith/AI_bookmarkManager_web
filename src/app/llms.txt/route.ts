import { absoluteUrl, siteConfig } from "@/lib/site";

/** llms.txt: a plain-text summary of the site for AI assistants and crawlers. */
export function GET() {
  const body = `# ${siteConfig.name}

> ${siteConfig.description}

Tidypin is an AI bookmark manager delivered as a Chrome add-on (also Edge and Brave). A Firefox add-on is coming soon.

## Pages
- [Home](${absoluteUrl("/")}): what Tidypin does, pricing and FAQ
- [Chrome add-on](${absoluteUrl("/chrome-addon")}): the AI bookmark manager Chrome add-on
- [Firefox add-on](${absoluteUrl("/firefox-addon")}): the Firefox add-on (coming soon)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
