import type { MetadataRoute } from "next";
import { WEB } from "@/lib/sdileni";
import { INDEXOVAT } from "@/lib/indexace";

/* robots.txt se skládá při sestavení. Zkušební web: zakázat vše.
   Ostrý web: vyhledávače i AI asistenti smí web číst a citovat (rozhodnutí 9. 12. 2026,
   SEO kontrola). Seznam-Extended NIKDY nezakazovat, vypnulo by to AI odpovědi Seznamu.
   /dekujeme/ se neblokuje: má meta noindex a robot ho musí vidět. */
export const dynamic = "force-static";

const AI_VYHLEDAVANI = ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "Claude-SearchBot", "Claude-User", "meta-webindexer"];
const AI_TRENINK = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "meta-externalagent", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  if (!INDEXOVAT) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_VYHLEDAVANI, allow: "/" },
      { userAgent: AI_TRENINK, allow: "/" },
      { userAgent: "SeznamBot", allow: "/" },
    ],
    sitemap: `${WEB}/sitemap.xml`,
  };
}
