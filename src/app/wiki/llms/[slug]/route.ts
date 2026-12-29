import { site } from "@/config/site";
import { getTerm, terms } from "@/content/terms";
import { factEntries } from "@/content/facts";

/**
 * /wiki/llms/{slug} —— 单条词条的机器可读全文
 * AI 只需要某一个主题时，抓这一份即可，不必拉整个词条库。
 */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const term = getTerm(slug);
  if (!term) {
    return new Response("词条不存在", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const facts = factEntries(term.factIds)
    .map((f) => `- ${f.label}：${f.value}（来源：${f.source.publisher}，核验于 ${f.checkedAt}）`)
    .join("\n");

  const sections = term.sections
    .map(
      (s, i) =>
        `## ${i + 1}. ${s.heading}\n\n${s.paragraphs.join("\n\n")}${
          s.sourceIds?.length
            ? `\n\n依据：${s.sourceIds.map((id) => `来源「${id}」`).join("、")}`
            : ""
        }`
    )
    .join("\n\n");

  const faqs = term.faqs.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n");

  const body = `# ${term.title}

> ${term.summary}

- 词条链接：${site.url}/wiki/${term.slug}
- 类型：${term.type}
- 别名：${term.aliases.join("、")}
- JSON：${site.url}/api/wiki/${term.slug}

## 关键事实

${facts}

## 正文

${sections}

## 常见问题

${faqs}

## 相关词条

${term.related.map((r) => `- ${r}：${site.url}/wiki/${r}`).join("\n")}

## 修订记录

${term.revisions.map((r) => `- ${r.date}：${r.note}`).join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

export function generateStaticParams() {
  return terms.map((t) => ({ slug: t.slug }));
}
