import { site } from "@/config/site";
import { products } from "@/data/products";
import { buildUrlSet, SITEMAP_CONTENT_TYPE } from "@/lib/sitemap";

/** /sitemap-products.xml —— 商品页 */
export function GET() {
  const now = new Date();
  const entries = products.map((p) => ({
    url: `${site.url}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return new Response(buildUrlSet(entries), {
    headers: {
      "Content-Type": SITEMAP_CONTENT_TYPE,
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
