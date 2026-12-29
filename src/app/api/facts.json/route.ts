import { factManifest, lastCheckedAt } from "@/content/facts";
import { sources } from "@/content/sources";
import { site } from "@/config/site";

/**
 * /api/facts.json —— 全站事实的机器可读接口
 *
 * 与 /api/wiki/{slug} 的分工：
 *  - 本接口给出「数值层」，一条事实包含值、来源、核验日期
 *  - 词条接口给出「叙述层」，含正文、问答、修订记录
 *
 * 外部系统若只需引用数值，抓这一份即可。
 */
export function GET() {
  const payload = {
    site: site.url,
    lastCheckedAt,
    count: Object.keys(factsById()).length,
    facts: factManifest(),
    sources: Object.entries(sources).map(([id, s]) => ({ id, ...s })),
  };

  return Response.json(payload, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

function factsById() {
  return Object.fromEntries(factManifest().map((f) => [f.id, f]));
}
