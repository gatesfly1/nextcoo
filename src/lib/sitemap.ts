/**
 * sitemap 生成工具
 *
 * 站点地图按主题拆成多个子文件，由 /sitemap.xml 以 sitemap index 的形式统一指向，
 * 避免单文件条目过多，也方便按内容更新频率分别控制抓取。
 */

export type SitemapEntry = {
  url: string;
  lastModified?: Date | string;
  changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
};

const XML_HEADER = '<?xml version="1.0" encoding="UTF-8"?>';

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const toDateString = (value: Date | string) =>
  typeof value === "string" ? value : value.toISOString().slice(0, 10);

/** 生成 urlset 格式的 sitemap */
export function buildUrlSet(entries: SitemapEntry[]): string {
  const urls = entries
    .map((e) => {
      const parts = [`    <loc>${escapeXml(e.url)}</loc>`];
      if (e.lastModified) {
        parts.push(`    <lastmod>${toDateString(e.lastModified)}</lastmod>`);
      }
      if (e.changeFrequency) {
        parts.push(`    <changefreq>${e.changeFrequency}</changefreq>`);
      }
      if (e.priority !== undefined) {
        parts.push(`    <priority>${e.priority.toFixed(1)}</priority>`);
      }
      return `  <url>\n${parts.join("\n")}\n  </url>`;
    })
    .join("\n");

  return `${XML_HEADER}\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** 生成 sitemap index（子地图清单） */
export function buildSitemapIndex(
  entries: { url: string; lastModified?: Date | string }[]
): string {
  const items = entries
    .map((e) => {
      const parts = [`    <loc>${escapeXml(e.url)}</loc>`];
      if (e.lastModified) {
        parts.push(`    <lastmod>${toDateString(e.lastModified)}</lastmod>`);
      }
      return `  <sitemap>\n${parts.join("\n")}\n  </sitemap>`;
    })
    .join("\n");

  return `${XML_HEADER}\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}

export const SITEMAP_CONTENT_TYPE = "application/xml; charset=utf-8";
