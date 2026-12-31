import { site } from "@/config/site";
import { terms, latestRevisionDate } from "@/content/terms";
import { buildUrlSet, SITEMAP_CONTENT_TYPE } from "@/lib/sitemap";

/** /sitemap-terms.xml —— 词条页，lastmod 取词条最近一次修订日期 */
export function GET() {
  const entries = terms.map((t) => ({
    url: `${site.url}/wiki/${t.slug}`,
    lastModified: new Date(latestRevisionDate(t)),
    changeFrequency: "monthly" as const,
    priority: t.hub ? 0.9 : 0.75,
  }));

  return new Response(buildUrlSet(entries), {
    headers: {
      "Content-Type": SITEMAP_CONTENT_TYPE,
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
