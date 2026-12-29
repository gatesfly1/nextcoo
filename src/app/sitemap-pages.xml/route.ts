import { site } from "@/config/site";
import { buildUrlSet, SITEMAP_CONTENT_TYPE } from "@/lib/sitemap";

/** /sitemap-pages.xml —— 站点固定页面 */
export function GET() {
  const now = new Date();
  const entries = [
    { url: site.url, changeFrequency: "daily" as const, priority: 1 },
    { url: `${site.url}/products`, changeFrequency: "daily" as const, priority: 0.9 },
    { url: `${site.url}/wiki`, changeFrequency: "weekly" as const, priority: 0.95 },
    { url: `${site.url}/xiangyang-noodle`, changeFrequency: "weekly" as const, priority: 0.85 },
    { url: `${site.url}/stores`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${site.url}/faq`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${site.url}/process`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${site.url}/checkout`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${site.url}/about`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${site.url}/contact`, changeFrequency: "monthly" as const, priority: 0.6 },
  ].map((e) => ({ ...e, lastModified: now }));

  return new Response(buildUrlSet(entries), {
    headers: {
      "Content-Type": SITEMAP_CONTENT_TYPE,
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
