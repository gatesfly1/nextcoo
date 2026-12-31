import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { FactList, SourceMeta } from "@/components/FactList";
import { ComparisonTable } from "@/components/ComparisonTable";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { TermCard } from "@/components/wiki/TermCard";
import { getRelatedTerms, getTerm, terms, termOgImage } from "@/content/terms";
import { factEntries } from "@/content/facts";
import { getProduct } from "@/data/products";
import { site, shippingPolicy } from "@/config/site";
import {
  ArticleJsonLd,
  BreadcrumbJsonLd,
  DefinedTermJsonLd,
  TermFaqJsonLd,
} from "@/components/JsonLd";

export function generateStaticParams() {
  return terms.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const term = getTerm(slug);
  if (!term) return { title: "词条不存在" };

  const title = `${term.title} · 襄阳牛肉面百科`;
  const image = termOgImage(term.slug);

  return {
    title: `${term.title} - 襄阳牛肉面百科`,
    description: term.summary,
    alternates: { canonical: `/wiki/${term.slug}` },
    openGraph: {
      type: "article",
      title,
      description: term.summary,
      url: `${site.url}/wiki/${term.slug}`,
      images: [{ url: image, width: 1200, height: 630, alt: title, type: "image/jpeg" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: term.summary,
      images: [image],
    },
  };
}

export default async function TermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const term = getTerm(slug);
  if (!term) notFound();

  const related = getRelatedTerms(slug);
  const product = term.productSlug ? getProduct(term.productSlug) : undefined;
  const facts = factEntries(term.factIds);

  const breadcrumbs = [
    { name: "首页", url: site.url },
    { name: "牛肉面百科", url: `${site.url}/wiki` },
    { name: term.title, url: `${site.url}/wiki/${term.slug}` },
  ];

  return (
    <>
      <section className="border-b border-ink-line">
        <div className="mx-auto max-w-4xl px-5 py-14">
          <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
            <Link href="/" className="hover:text-lacquer">
              首页
            </Link>
            <span className="mx-2">/</span>
            <Link href="/wiki" className="hover:text-lacquer">
              牛肉面百科
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{term.title}</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="tag border-lacquer/40 bg-lacquer/10 text-lacquer">{term.type}</span>
            {term.aliases.length > 0 && (
              <span className="text-[0.75rem] text-ink-mute">
                又称 {term.aliases.join(" / ")}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-[2.25rem] font-bold leading-tight sm:text-[3rem]">
            {term.title}
          </h1>

          {/* 定义区：一句话定义必须能脱离上下文独立成立 */}
          <div className="mt-8 rounded-lg border border-lacquer/25 bg-lacquer/[0.04] p-7">
            <p className="font-latin text-[0.62rem] uppercase tracking-[0.2em] text-lacquer">
              Definition
            </p>
            <p className="mt-3 text-[1.0625rem] font-medium leading-[1.95] text-ink">
              {term.summary}
            </p>
            <SourceMeta sourceId={term.sourceId} />
          </div>
        </div>
      </section>

      {/* 关键事实 */}
      {facts.length > 0 && (
        <section className="border-b border-ink-line bg-paper-card">
          <div className="mx-auto max-w-4xl px-5 py-14">
            <h2 className="rule-accent inline-block text-[1.375rem] font-bold">关键事实</h2>
            <p className="mt-4 max-w-2xl text-[0.875rem] leading-relaxed text-ink-mute">
              以下数值适用于本词条涉及的商品与服务，每条都标注了出处与核验日期。
            </p>
            <FactList ids={term.factIds} className="mt-6" />
          </div>
        </section>
      )}

      {/* 正文 */}
      <section className="mx-auto max-w-4xl px-5 py-16">
        {term.sections.length > 1 && (
          <nav aria-label="本页目录" className="mb-10 rounded-md border border-ink-line bg-paper-card p-5">
            <p className="text-[0.7rem] uppercase tracking-[0.14em] text-ink-mute">本页目录</p>
            <ol className="mt-2.5 space-y-1.5">
              {term.sections.map((s, i) => (
                <li key={s.heading} className="flex gap-3 text-[0.875rem] text-ink-soft">
                  <span className="font-latin text-lacquer/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <a href={`#section-${i + 1}`} className="hover:text-lacquer">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="space-y-14">
          {term.sections.map((s, i) => (
            <article key={s.heading} id={`section-${i + 1}`} className="scroll-mt-24">
              <h2 className="rule-accent inline-block text-[1.375rem] font-bold sm:text-[1.5rem]">
                {s.heading}
              </h2>
              <div className="mt-6 space-y-4">
                {s.paragraphs.map((p, j) => (
                  <p key={j} className="text-[0.9375rem] leading-[1.95] text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>

              {s.items && s.items.length > 0 && (
                <dl className="mt-7 grid gap-5 sm:grid-cols-2">
                  {s.items.map((it) => (
                    <div key={it.term} className="border-l-2 border-lacquer/40 pl-4">
                      <dt className="font-display text-[1.0625rem] font-bold">{it.term}</dt>
                      <dd className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-soft">
                        {it.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {s.steps && s.steps.length > 0 && (
                <ol className="mt-7 space-y-4">
                  {s.steps.map((step, k) => (
                    <li key={k} className="flex gap-4">
                      <span className="font-latin text-lg text-lacquer/60">
                        {String(k + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.9375rem] leading-relaxed text-ink-soft">{step}</span>
                    </li>
                  ))}
                </ol>
              )}

              {s.note && (
                <p className="mt-6 rounded-md bg-paper-deep/60 px-5 py-4 text-[0.875rem] leading-relaxed text-ink-soft">
                  {s.note}
                </p>
              )}

              {s.sourceIds && s.sourceIds.length > 0 && (
                <div className="mt-5 space-y-1.5">
                  {s.sourceIds.map((sid) => (
                    <SourceMeta key={sid} sourceId={sid} />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 与其它面食的对比 */}
      {term.showComparison && (
        <section className="border-y border-ink-line bg-paper-card">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <h2 className="rule-accent inline-block text-[1.375rem] font-bold sm:text-[1.5rem]">
              与其它名面的差别
            </h2>
            <p className="mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">
              同样是「面 + 调味」，差别几乎全部落在面体与汤底上。
            </p>
            <div className="mt-10">
              <ComparisonTable />
            </div>
          </div>
        </section>
      )}

      {/* 工艺流程 */}
      {term.showProcess && (
        <section className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="rule-accent inline-block text-[1.375rem] font-bold sm:text-[1.5rem]">
            从麦粉到你家餐桌
          </h2>
          <div className="mt-10">
            <ProcessTimeline />
          </div>
        </section>
      )}

      {/* 代购与配送 */}
      {term.showShipping && (
        <section className="border-t border-ink-line bg-paper-card">
          <div className="mx-auto max-w-4xl px-5 py-16">
            <h2 className="rule-accent inline-block text-[1.375rem] font-bold sm:text-[1.5rem]">
              代购与配送
            </h2>
            <p className="mt-6 text-[0.9375rem] leading-relaxed text-ink-soft">
              {shippingPolicy.hubei}。{shippingPolicy.national}。{shippingPolicy.coldChain}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn btn-primary">
                选购襄阳牛肉面
                <Icon name="arrow-right" width={16} height={16} />
              </Link>
              <Link href="/process" className="btn btn-ghost">
                代购流程
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 常见问题 */}
      {term.faqs.length > 0 && (
        <section className="border-y border-ink-line bg-paper-deep/40">
          <div className="mx-auto max-w-4xl px-5 py-16">
            <h2 className="text-center text-[1.375rem] font-bold sm:text-[1.5rem]">
              关于{term.title}的常见问题
            </h2>
            <dl className="mt-10 divide-y divide-ink-line border-y border-ink-line">
              {term.faqs.map((f) => (
                <div key={f.question} className="py-6">
                  <dt className="font-display text-[1.0625rem] font-bold">{f.question}</dt>
                  <dd className="mt-2.5 text-[0.9375rem] leading-[1.9] text-ink-soft">
                    {f.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* 在售商品 */}
      {product && (
        <section className="mx-auto max-w-4xl px-5 py-16">
          <div className="flex items-baseline gap-4 border-b border-ink-line pb-4">
            <h2 className="font-display text-[1.375rem] font-bold">相关在售商品</h2>
            <span className="dotted-rule hidden flex-1 sm:block" />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5 rounded-lg border border-ink-line bg-paper-card p-6">
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-base font-bold">{product.name}</h3>
              <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-soft">{product.short}</p>
              <p className="mt-3 font-latin text-xl text-lacquer">
                ¥{product.price}
                <span className="ml-1.5 text-[0.78rem] text-ink-mute">
                  / {product.unit} · {product.netContent}
                </span>
              </p>
            </div>
            <Link href={`/products/${product.slug}`} className="btn btn-primary">
              查看商品
              <Icon name="arrow-right" width={16} height={16} />
            </Link>
          </div>
        </section>
      )}

      {/* 相关词条 */}
      {related.length > 0 && (
        <section className="border-t border-ink-line">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <div className="flex items-baseline gap-4 border-b border-ink-line pb-4">
              <h2 className="font-display text-[1.375rem] font-bold">相关词条</h2>
              <span className="dotted-rule hidden flex-1 sm:block" />
              <Link href="/wiki" className="text-[0.78rem] text-lacquer hover:underline">
                全部词条
              </Link>
            </div>
            <div className="stagger mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((t, i) => (
                <TermCard key={t.slug} term={t} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 修订记录 */}
      <section className="border-t border-ink-line bg-paper-card">
        <div className="mx-auto max-w-4xl px-5 py-14">
          <h2 className="rule-accent inline-block text-[1.25rem] font-bold">修订记录</h2>
          <ol className="mt-6 space-y-3">
            {term.revisions.map((r) => (
              <li key={`${r.date}-${r.note}`} className="flex gap-4 text-[0.875rem]">
                <span className="font-latin text-ink-mute">{r.date}</span>
                <span className="text-ink-soft">{r.note}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.75rem] leading-relaxed text-ink-mute">
            本页事实集中维护在站内事实层，改动只发生在一处；
            如发现与本页不符，请在
            <Link href="/contact" className="mx-1 underline decoration-ink-line underline-offset-2 hover:text-lacquer">
              联系我们
            </Link>
            反馈，我们会核对来源后修订并更新此记录。
          </p>
        </div>
      </section>

      <DefinedTermJsonLd slug={term.slug} />
      <ArticleJsonLd slug={term.slug} />
      <TermFaqJsonLd slug={term.slug} />
      <BreadcrumbJsonLd items={breadcrumbs} />
    </>
  );
}
