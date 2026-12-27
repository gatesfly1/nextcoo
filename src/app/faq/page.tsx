import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaqJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { site } from "@/config/site";
import { faqs } from "@/data/faq";

export const metadata: Metadata = {
  title: "常见问题 | 襄阳牛肉面代购 FAQ",
  description:
    "襄阳牛肉面代购常见问题解答：襄阳牛肉面和兰州拉面的差别、三款面品的口味与配料差别、配送范围与时效、碱面煮法、起售量与价格、开票与团购、食品安全资质等。",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const groups = [
    { key: "产品", title: "产品与口味", en: "Product" },
    { key: "物流", title: "配送与时效", en: "Shipping" },
    { key: "订购", title: "下单与售后", en: "Ordering" },
    { key: "品质", title: "资质与储存", en: "Quality" },
  ];

  return (
    <>
      <section className="border-b border-ink-line">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
            <Link href="/" className="hover:text-lacquer">
              首页
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">常见问题</span>
          </nav>
          <h1 className="mt-5 text-[2.25rem] font-bold sm:text-[3rem]">常见问题</h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.9] text-ink-soft">
            {faqs.length} 个被问得最多的问题。每个答案都可以独立阅读，
            不需要联系客服才能看懂。
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-5 py-14">
        {groups.map((g) => {
          const items = faqs.filter((f) => f.category === g.key);
          if (!items.length) return null;
          return (
            <section key={g.key} className="mb-14 last:mb-0">
              <div className="flex items-baseline gap-4 border-b border-ink-line pb-4">
                <h2 className="font-display text-[1.375rem] font-bold">{g.title}</h2>
                <span className="font-latin text-[0.68rem] uppercase tracking-[0.18em] text-ink-mute">
                  {g.en}
                </span>
                <span className="dotted-rule hidden flex-1 sm:block" />
                <span className="font-latin text-sm text-ink-mute">{items.length}</span>
              </div>
              <div className="mt-2">
                <FaqAccordion items={items} />
              </div>
            </section>
          );
        })}

        <div className="card mt-16 p-8 text-center">
          <h2 className="text-[1.25rem] font-bold">还没找到答案？</h2>
          <p className="mt-3 text-[0.9375rem] text-ink-soft">
            客服微信 {site.contact.wechat}，{site.contact.serviceHours} 在线，
            襄阳本地的阿姨也会回你。
          </p>
          <Link href="/contact" className="btn btn-primary mt-6">
            联系客服
          </Link>
        </div>
      </div>

      <FaqJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "首页", url: site.url },
          { name: "常见问题", url: `${site.url}/faq` },
        ]}
      />
    </>
  );
}
