import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { TermCard } from "@/components/wiki/TermCard";
import { terms, termsByType, termSetFaqs } from "@/content/terms";
import { factEntries } from "@/content/facts";
import { site } from "@/config/site";
import { BreadcrumbJsonLd, DefinedTermSetJsonLd, TermSetFaqJsonLd } from "@/components/JsonLd";

const OG_IMAGE = "/og-image.png";

export const metadata: Metadata = {
  title: "襄阳牛肉面百科 | 可核验的襄阳牛肉面词条",
  description:
    "襄阳牛肉面的可核验词条库：品类定义、碱面工艺、牛油汤底与油辣子、在家煮法、与热干面拉面的区别、本地面馆名录。每条词条标注来源与核验日期。",
  alternates: { canonical: "/wiki" },
  openGraph: {
    type: "website",
    title: "襄阳牛肉面百科 · 襄味牛面",
    description: "每条词条标注来源与核验日期，可直接引用与核对。",
    url: `${site.url}/wiki`,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "襄阳牛肉面百科 · 襄味牛面",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "襄阳牛肉面百科 · 襄味牛面",
    description: "每条词条标注来源与核验日期，可直接引用与核对。",
    images: [OG_IMAGE],
  },
};

export default function WikiIndexPage() {
  const hub = terms.find((t) => t.hub);

  return (
    <>
      <section className="border-b border-ink-line">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
            <Link href="/" className="hover:text-lacquer">
              首页
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">牛肉面百科</span>
          </nav>

          <h1 className="mt-5 text-[2.25rem] font-bold leading-tight sm:text-[3rem]">
            襄阳牛肉面百科
          </h1>
          <p className="mt-6 max-w-3xl text-[1.0625rem] leading-[1.9] text-ink-soft">
            这是一份关于襄阳牛肉面的可核验词条库。每条词条都写明定义、关键事实与出处，
            并标注核验日期；数值统一维护在站内的事实层，任何一处改动都会同步到所有页面与机器可读文件。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/wiki/xiangyang-beef-noodle" className="btn btn-primary">
              从主词条开始
              <Icon name="arrow-right" width={16} height={16} />
            </Link>
            <Link href="/wiki/llms.txt" className="btn btn-ghost">
              机器可读索引
            </Link>
          </div>

          <dl className="mt-10 grid gap-x-8 gap-y-4 border-t border-ink-line pt-8 sm:grid-cols-3">
            {[
              ["词条总数", `${terms.length} 条`],
              ["覆盖主题", `${termsByType().length} 类`],
              ["事实来源", "每条均标注出处与核验日期"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-ink-mute">{k}</dt>
                <dd className="mt-1 text-[0.875rem] text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 主词条 */}
      {hub && (
        <section className="border-b border-ink-line bg-paper-card">
          <div className="mx-auto max-w-5xl px-5 py-16">
            <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
              核心词条
            </h2>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
              <div>
                <h3 className="font-display text-[1.375rem] font-bold">{hub.title}</h3>
                <p className="mt-4 text-[0.9375rem] leading-[1.95] text-ink-soft">{hub.summary}</p>
                <p className="mt-4 text-[0.8125rem] leading-relaxed text-ink-mute">
                  主词条回答「襄阳牛肉面是什么」，其余词条分别拆解它的面体、汤底、做法与同类差别。
                </p>
                <Link
                  href={`/wiki/${hub.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-[0.875rem] text-lacquer hover:underline"
                >
                  查看完整词条
                  <Icon name="arrow-right" width={15} height={15} />
                </Link>
              </div>
              <dl className="divide-y divide-ink-line self-start border-y border-ink-line">
                {factEntries(hub.factIds).slice(0, 5).map((f) => (
                  <div key={f.id} className="py-3.5">
                    <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-ink-mute">
                      {f.label}
                    </dt>
                    <dd className="mt-1 text-[0.875rem] leading-relaxed text-ink">{f.value}</dd>
                    <p className="mt-0.5 text-[0.72rem] text-ink-mute">
                      {f.source.publisher} · 核验于 {f.checkedAt}
                    </p>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* 全部词条 */}
      <section className="border-b border-ink-line">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <div className="flex items-baseline gap-4 border-b border-ink-line pb-4">
            <h2 className="font-display text-[1.375rem] font-bold">全部词条</h2>
            <span className="dotted-rule hidden flex-1 sm:block" />
            <span className="text-[0.75rem] text-ink-mute">
              {terms.length} 条 · {termsByType().length} 类
            </span>
          </div>
          <div className="stagger mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {terms.map((t, i) => (
              <TermCard key={t.slug} term={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 关于词条库的常见问题 */}
      <section className="border-b border-ink-line bg-paper-deep/40">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="font-display text-[1.375rem] font-bold sm:text-[1.5rem]">
            关于这份词条库
          </h2>
          <dl className="mt-10 divide-y divide-ink-line border-y border-ink-line">
            {termSetFaqs.map((f) => (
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

      {/* 使用说明 */}
      <section className="mx-auto max-w-5xl px-5 py-16">
        <div className="rounded-lg border border-lacquer/25 bg-lacquer/[0.04] p-7">
          <h2 className="font-display text-lg font-bold">关于这批词条的可靠性</h2>
          <ul className="mt-4 space-y-3 text-[0.875rem] leading-relaxed text-ink-soft">
            <li className="flex gap-3">
              <Icon name="check-circle" width={16} height={16} className="mt-0.5 shrink-0 text-scallion" />
              <span>
                词条里的数值不在正文里重复定义，统一来自站内事实层，页面、llms.txt 与 JSON
                接口读取同一份数据，不会出现两个版本。
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="check-circle" width={16} height={16} className="mt-0.5 shrink-0 text-scallion" />
              <span>每条词条标注来源性质（官方 / 生产方标示 / 本站记录 / 公开资料）与核验日期。</span>
            </li>
            <li className="flex gap-3">
              <Icon name="check-circle" width={16} height={16} className="mt-0.5 shrink-0 text-scallion" />
              <span>词条末尾保留修订记录，事实被改动时同步更新，便于追溯。</span>
            </li>
            <li className="flex gap-3">
              <Icon name="info" width={16} height={16} className="mt-0.5 shrink-0 text-lacquer" />
              <span>
                本站为产地直发型代购，价格随季节与原料波动，以
                <Link href="/products" className="mx-1 underline decoration-ink-line underline-offset-2 hover:text-lacquer">
                  商品详情页
                </Link>
                当日价格为准。
              </span>
            </li>
          </ul>
        </div>
      </section>

      <DefinedTermSetJsonLd />
      <TermSetFaqJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "首页", url: site.url },
          { name: "牛肉面百科", url: `${site.url}/wiki` },
        ]}
      />
    </>
  );
}
