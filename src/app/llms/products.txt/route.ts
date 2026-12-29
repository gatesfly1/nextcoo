import { site } from "@/config/site";
import { products } from "@/data/products";

/**
 * /llms/products.txt —— 商品目录分片
 * 规格、卖点、食用方法与可选项的完整表述，供 AI 直接引用。
 */
export function GET() {
  const body = `# 襄味牛面 · 商品目录

> 本站共 ${products.length} 款成品面品，均为常温代发。价格以商品详情页当日为准。

${products
  .map((p) => {
    const variants = p.variants
      .map((v) => `  - 规格「${v.label}」：¥${v.price}${v.note ? `（${v.note}）` : ""}`)
      .join("\n");
    return `## ${p.name}

- 链接：${site.url}/products/${p.slug}
- 分类：${p.category}
- 一句话：${p.short}
- 详细介绍：${p.description}
- 参考价：¥${p.price} 起 / ${p.unit}
- 净含量：${p.netContent}
- 产地：${p.origin}
- 保质期：${p.shelfLife}
- 储存方式：${p.storage}
- 起售量：${p.minOrderQuantity ? `${p.minOrderQuantity} 盒` : "不限"}
- 配送：${p.nationwide ? "全国可发（常温）" : "仅限湖北省内"}
- 规格参数：
${p.specs.map((s) => `  - ${s.label}：${s.value}`).join("\n")}
- 卖点：${p.highlights.join("；")}
- 食用方法：
${p.howTo.map((h, i) => `  ${i + 1}. ${h}`).join("\n")}
- 可选规格与价格：
${variants}
`;
  })
  .join("\n")}
---

## 相关页面

- 全部商品：${site.url}/products
- 下单方式：${site.url}/checkout
- 配送政策：${site.url}/llms/policy.txt
- 事实接口：${site.url}/api/facts.json
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
