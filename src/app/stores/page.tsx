import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { stores } from "@/data/stores";
import { site } from "@/config/site";
import { BreadcrumbJsonLd, StoreListJsonLd } from "@/components/JsonLd";
import { SourceMeta } from "@/components/FactList";

export const metadata: Metadata = {
  title: "代购店铺 | 襄阳牛肉面代购 · 小马哥襄阳牛肉面",
  description:
    "襄味牛面代购的线下襄阳面馆：小马哥襄阳牛肉面、张湾交通路面馆。堂食现做，可代购热面，商品不在线标价，购买需联系客服确认款式与配送。",
  alternates: { canonical: "/stores" },
  openGraph: {
    title: "代购店铺 · 襄味牛面",
    description: "小马哥襄阳牛肉面、张湾交通路面馆：堂食现做，可代购热面到外地。",
    url: `${site.url}/stores`,
  },
};

export default function StoresPage() {
  return (
    <>
      <section className="border-b border-ink-line">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
            <Link href="/" className="hover:text-lacquer">
              首页
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">代购店铺</span>
          </nav>
          <h1 className="mt-5 text-[2.25rem] font-bold leading-tight sm:text-[3rem]">
            代购店铺
          </h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.9] text-ink-soft">
            除了本站在售的成品面，我们还帮部分襄阳本地面馆做代购：店里现做，我们按你的口味下单，
            再安排配送。这类店铺商品不在线标价，购买前请先联系客服确认款式与配送方式。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14">
        <div className="space-y-8">
          {stores.map((s, i) => (
            <Reveal key={s.slug} delay={i * 80}>
              <article className="card p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="tag border-lacquer/40 bg-lacquer/10 text-lacquer">
                    <Icon name="map-pin" width={12} height={12} />
                    襄阳本地面馆
                  </span>
                  <span className="tag border-ink/25 text-ink-mute">需联系客服购买</span>
                </div>

                <h2 className="mt-5 font-display text-[1.375rem] font-bold sm:text-[1.625rem]">
                  {s.name}
                </h2>
                <p className="mt-3 text-[0.9375rem] leading-[1.9] text-ink-soft">
                  {s.description}
                </p>

                <div className="mt-6">
                  <p className="text-[0.8125rem] font-medium text-ink-soft">可代购品类</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-xs border border-ink-line px-2.5 py-1 text-[0.78rem] text-ink-soft"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-6 flex items-start gap-2 rounded-md bg-paper-deep/60 px-4 py-3 text-[0.8125rem] leading-relaxed text-ink-soft">
                  <Icon name="info" width={15} height={15} className="mt-0.5 shrink-0 text-lacquer" />
                  {s.purchaseNote}
                </p>

                <SourceMeta sourceId={s.sourceId} />

                <div className="mt-7 flex flex-wrap gap-3 border-t border-ink-line pt-6">
                  <Link href="/checkout#qr" className="btn btn-primary">
                    <Icon name="message-circle" width={16} height={16} />
                    联系客服购买
                  </Link>
                  <Link href="/contact" className="btn btn-ghost">
                    其它联系方式
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/products" className="btn btn-ghost">
            看在售成品面
            <Icon name="arrow-right" width={16} height={16} />
          </Link>
        </div>
      </section>

      <StoreListJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "首页", url: site.url },
          { name: "代购店铺", url: `${site.url}/stores` },
        ]}
      />
    </>
  );
}
