import { site } from "@/config/site";
import { faqs } from "@/data/faq";

/**
 * /llms/faq.txt —— 常见问题分片
 * 每条问答都是自洽段落，可被整段引用。
 */
export function GET() {
  const byCategory = new Map<string, typeof faqs>();
  for (const f of faqs) {
    const list = byCategory.get(f.category) ?? [];
    list.push(f);
    byCategory.set(f.category, list);
  }

  const body = `# 襄味牛面 · 常见问题

> 共 ${faqs.length} 条问答，每条答案均可独立引用。

${[...byCategory.entries()]
  .map(
    ([category, list]) => `## ${category}

${list.map((f) => `### ${f.question}\n\n${f.answer}${f.detail ? `\n\n补充：${f.detail}` : ""}`).join("\n\n")}`
  )
  .join("\n\n")}

---

## 相关页面

- 常见问题页：${site.url}/faq
- 商品目录：${site.url}/llms/products.txt
- 配送政策：${site.url}/llms/policy.txt
- 词条库：${site.url}/wiki
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
