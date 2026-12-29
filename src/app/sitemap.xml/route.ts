import { site } from "@/config/site";
import { buildSitemapIndex, SITEMAP_CONTENT_TYPE } from "@/lib/sitemap";

/**
 * /sitemap.xml —— 站点地图索引
 * 按内容性质拆成三个子地图，抓取器按需取用。
 */
export function GET() {
  const now = new Date();
  const body = buildSitemapIndex([
    { url: `${site.url}/sitemap-pages.xml`, lastModified: now },
    { url: `${site.url}/sitemap-products.xml`, lastModified: now },
    { url: `${site.url}/sitemap-terms.xml`, lastModified: now },
  ]);

  return new Response(body, {
    headers: {
      "Content-Type": SITEMAP_CONTENT_TYPE,
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
