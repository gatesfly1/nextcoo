import { site } from "@/config/site";
import { getTerm, terms, latestRevisionDate } from "@/content/terms";
import { factEntries } from "@/content/facts";

/**
 * /api/wiki/{slug} —— 单条词条的结构化 JSON
 *
 * 与 /wiki/llms/{slug}.txt 的分工：文本版给人和大模型直接读，
 * JSON 版给程序按字段取用（含来源、核验日期、事实 ID）。
 */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const term = getTerm(slug);
  if (!term) {
    return Response.json({ error: "词条不存在" }, { status: 404 });
  }

  const payload = {
    id: term.id,
    slug: term.slug,
    title: term.title,
    type: term.type,
    aliases: term.aliases,
    summary: term.summary,
    url: `${site.url}/wiki/${term.slug}`,
    source: factEntries([term.factIds[0]])[0]?.source,
    facts: factEntries(term.factIds).map((f) => ({
      id: f.id,
      label: f.label,
      value: f.value,
      sourceId: f.sourceId,
      source: f.source,
      checkedAt: f.checkedAt,
    })),
    sections: term.sections.map((s) => ({
      heading: s.heading,
      paragraphs: s.paragraphs,
      sourceIds: s.sourceIds ?? [],
    })),
    faqs: term.faqs,
    related: term.related,
    revisions: term.revisions,
    productSlug: term.productSlug,
    lastCheckedAt: latestRevisionDate(term),
  };

  return Response.json(payload, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

export function generateStaticParams() {
  return terms.map((t) => ({ slug: t.slug }));
}
