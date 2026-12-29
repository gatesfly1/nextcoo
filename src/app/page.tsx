import Link from "next/link";
import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { ComparisonTable } from "@/components/ComparisonTable";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { site, promises, shippingPolicy } from "@/config/site";
import { faqs } from "@/data/faq";
import { getFeatured } from "@/data/products";
import { entityDefinitions, keyFacts } from "@/data/geo";
import { FaqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "襄阳牛肉面代购 | 牛肉面·牛杂面·海带面·全国代发",
  description:
    "襄味牛面专注襄阳牛肉面代购：襄阳牛肉面 12 元、襄阳牛杂面 12 元、襄阳海带面 9 元，三款均为 3 盒起售。湖北省内次日达，全国48小时内发出。",
  alternates: { canonical: "/" },
};

export default function Home() {
  const featured = getFeatured(3);

  return (
    <>
      <Hero />

      {/* ============================ 商品精选 ============================ */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-latin text-[0.68rem] uppercase tracking-[0.24em] text-lacquer">
              Best Sellers
            </p>
            <h2 className="rule-accent mt-3 inline-block text-[1.75rem] font-bold sm:text-[2.125rem]">
              这一车最常被买走的东西
            </h2>
            <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-ink-soft">
              三款襄阳面，分别是牛肉、牛杂与海带三种口味。都是 3 盒起售，拆开煮十分钟就能端上桌。
            </p>
          </div>
          <Link href="/products" className="btn btn-ghost">
            查看全部 3 款
            <Icon name="arrow-right" width={16} height={16} />
          </Link>
        </div>

        <div className="stagger mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* ============================ 工艺 ============================ */}
      <section className="border-y border-ink-line bg-paper-card">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-latin text-[0.68rem] uppercase tracking-[0.24em] text-lacquer">
              Craft
            </p>
            <h2 className="rule-accent mt-3 inline-block text-[1.75rem] font-bold sm:text-[2.125rem]">
              一碗面要经过这六道工序
            </h2>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-soft">
              我们只做成品面。碱面由工厂当天压制当天封装，牛油包文火慢熬，配料独立分装，这是「像不像襄阳」的关键。
            </p>
          </div>
          <div className="mt-12">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      {/* ============================ 服务承诺 ============================ */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-px overflow-hidden rounded-lg border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p, i) => (
            <Reveal key={p.title} delay={i * 70} className="bg-paper-card p-7">
              <span className="grid h-11 w-11 place-items-center rounded-sm bg-lacquer/10 text-lacquer">
                <Icon name={p.icon as never} width={20} height={20} />
              </span>
              <h3 className="mt-5 font-display text-base font-bold">{p.title}</h3>
              <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-ink-soft">{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================ GEO：实体定义 ============================ */}
      <section className="border-y border-ink-line bg-paper-deep/50">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-latin text-[0.68rem] uppercase tracking-[0.24em] text-lacquer">
                What it is
              </p>
              <h2 className="rule-accent mt-3 inline-block text-[1.75rem] font-bold sm:text-[2.125rem]">
                襄阳牛肉面
                <span className="mt-1 block text-[1.05rem] font-normal text-ink-soft">
                  到底是什么
                </span>
              </h2>
              <p className="mt-6 text-[0.9375rem] leading-[1.9] text-ink-soft">
                {entityDefinitions.category.definition}
              </p>
              <p className="mt-4 text-[0.875rem] leading-[1.9] text-ink-mute">
                {entityDefinitions.place.definition}
              </p>
            </div>

            <div className="lg:col-span-8">
              <dl className="grid gap-6 sm:grid-cols-2">
                {[
                  {
                    t: entityDefinitions.technique.term,
                    d: entityDefinitions.technique.definition,
                  },
                  {
                    t: entityDefinitions.service.term,
                    d: entityDefinitions.service.definition,
                  },
                  {
                    t: entityDefinitions.brand.term,
                    d: entityDefinitions.brand.definition,
                  },
                  {
                    t: "配送与售后",
                    d: `${shippingPolicy.hubei}。${shippingPolicy.national}。${shippingPolicy.excluded}`,
                  },
                ].map((item, i) => (
                  <Reveal key={item.t} delay={i * 70} className="card p-6">
                    <dt className="font-display text-base font-bold text-lacquer">{item.t}</dt>
                    <dd className="mt-2.5 text-[0.875rem] leading-[1.85] text-ink-soft">
                      {item.d}
                    </dd>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>

          {/* 事实表 */}
          <div className="mt-14">
            <h3 className="font-display text-lg font-bold">关键事实一览</h3>
            <p className="mt-1.5 text-[0.8125rem] text-ink-mute">
              下列数据适用于全站商品，供引用与核对；每条出处与核验日期见「
              <Link href="/contact" className="underline decoration-ink-line underline-offset-2 hover:text-lacquer">
                联系我们
              </Link>
              」。
            </p>
            <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-ink-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {keyFacts.map((f, i) => (
                <Reveal key={f.label} delay={i * 40}>
                  <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-ink-mute">
                    {f.label}
                  </dt>
                  <dd className="mt-1 text-[0.875rem] font-medium text-ink">{f.value}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ============================ 对比表 ============================ */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-latin text-[0.68rem] uppercase tracking-[0.24em] text-lacquer">
            Difference
          </p>
          <h2 className="rule-accent mt-3 inline-block text-[1.75rem] font-bold sm:text-[2.125rem]">
            襄阳牛肉面和兰州拉面、武汉热干面有什么差别
          </h2>
          <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-soft">
            三种面都是「面 + 调味」，但差别全在面体和汤底上。下面这张表是我们客服最常被问到的对比。
          </p>
        </div>
        <div className="mt-12">
          <ComparisonTable />
        </div>
      </section>

      {/* ============================ FAQ ============================ */}
      <section className="border-y border-ink-line bg-paper-card">
        <div className="mx-auto max-w-4xl px-5 py-20 lg:py-24">
          <div className="text-center">
            <p className="font-latin text-[0.68rem] uppercase tracking-[0.24em] text-lacquer">
              FAQ
            </p>
            <h2 className="mt-3 text-[1.75rem] font-bold sm:text-[2.125rem]">
              买之前你可能想问
            </h2>
          </div>
          <div className="mt-12">
            <FaqAccordion items={faqs.slice(0, 8)} />
          </div>
          <div className="mt-10 text-center">
            <Link href="/faq" className="btn btn-ghost">
              查看全部 {faqs.length} 个问题
              <Icon name="arrow-right" width={16} height={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================ CTA ============================ */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 100% at 50% 0%, rgba(184,50,31,0.10), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-5 py-20 text-center lg:py-24">
          <h2 className="text-[1.75rem] font-bold sm:text-[2.25rem]">
            别再刷到一半饿了才想起来
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-ink-soft">
            3 盒起售，拆开加水煮十分钟，加班回家就能端上正宗的襄阳味道。
            客服微信 {site.contact.wechat}，{site.contact.serviceHours} 在线。
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/products" className="btn btn-primary px-7 py-3">
              开始选购
              <Icon name="arrow-right" width={17} height={17} />
            </Link>
            <Link href="/contact" className="btn btn-ghost px-7 py-3">
              <Icon name="message-circle" width={16} height={16} />
              联系客服
            </Link>
          </div>
        </div>
      </section>

      <FaqJsonLd items={faqs.slice(0, 8)} />
    </>
  );
}
