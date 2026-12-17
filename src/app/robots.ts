import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // Block all crawlers on preview domain — only production should be indexed
  if (process.env.NEXT_PUBLIC_SITE_URL?.includes("preview.wfnext.com") || process.env.NEXT_PUBLIC_SITE_URL?.includes("preview.workforcenext.in")) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  // Each per-bot group needs its own disallow because, per RFC 9309,
  // a crawler that matches a specific group ignores the wildcard rules.
  const aiAndSearchBots = [
    "Googlebot",
    "Bingbot",
    "GPTBot",
    "ChatGPT-User",
    "Google-Extended",
    "PerplexityBot",
    "ClaudeBot",
    "anthropic-ai",
    "Amazonbot",
    "Applebot-Extended",
    "OAI-SearchBot",
    "Grokbot",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      ...aiAndSearchBots.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/api/"],
      })),
    ],
    sitemap: "https://wfnext.com/sitemap.xml",
  };
}
