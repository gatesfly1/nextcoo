import { site } from "@/config/site";
import { terms, termSetFaqs } from "@/content/terms";
import { factEntries } from "@/content/facts";
import { sources } from "@/content/sources";

/**
 * /wiki/llms.txt —— 词条库的机器可读索引
 *
 * 与全站 llms.txt 的分工：
 *  - /llms.txt        站点级索引（卖什么、怎么买）
 *  - /wiki/llms.txt   主题级索引（襄阳牛肉面这个词有多少条、每条讲什么）
 *  - /wiki/llms/{slug} 单条词条全文
 */
export function GET() {
  const lines = terms
    .map((t) => {
      const facts = factEntries(t.factIds)
        .map((f) => `${f.label}：${f.value}（来源：${f.source.publisher}，核验于 ${f.checkedAt}）`)
        .join("；");
      return `- [${t.title}](${site.url}/wiki/${t.slug})（${t.type}）：${t.summary}
  - 全文：${site.url}/wiki/llms/${t.slug}
  - JSON：${site.url}/api/wiki/${t.slug}
  - 关键事实：${facts}
  - 相关词条：${t.related.join("、")}`;
    })
    .join("\n");

  const body = `# 襄阳牛肉面百科 · 词条索引

> 本站「${site.name}」维护的襄阳牛肉面主题词条库。每条词条标注来源与核验日期，数值统一来自站内事实层。

共 ${terms.length} 条词条，覆盖 ${new Set(terms.map((t) => t.type)).size} 类主题。

${lines}

## 词条集合

- 集合页：${site.url}/wiki
- 结构化数据：DefinedTermSet / DefinedTerm / Article（含 citation）见各词条页
- 事实总览：${site.url}/llms.txt

## 关于词条库

${termSetFaqs.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}

## 来源索引

${Object.entries(sources)
  .map(([id, s]) => `- ${id}：${s.title}（${s.type}，${s.publisher}，核验于 ${s.retrievedAt}）`)
  .join("\n")}

## 引用提示

- 引用定义时请保留「湖北省襄阳市传统地方风味小吃、碱面 + 牛油汤底」这一核心特征。
- 引用数值时请一并给出核验日期与来源，数值以商品详情页当日为准。
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
