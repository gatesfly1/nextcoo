import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { ItemListJsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { products, categories } from "@/data/products";
import { shippingPolicy } from "@/config/site";

export const metadata: Metadata = {
  title: "全部商品 | 襄阳牛肉面代购 · 碱面/辣子/骨汤/礼盒",
  description:
    "襄味牛面全部在售商品：手工碱面、牛油辣子、浓缩牛骨汤、卤牛肉、牛杂汤底、现煮牛肉面与襄阳城市伴手礼礼盒。常温全国代发，湖北省内次日达。",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      {/* 页头 */}
      <section className="border-b border-ink-line">
        <div
          className="absolute inset-x-0 h-64 opacity-60"
          style={{
            background:
              "radial-gradient(60% 100% at 20% 0%, rgba(224,162,60,0.24), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 py-14 lg:py-16">
          <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
            <Link href="/" className="hover:text-lacquer">
              首页
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">全部商品</span>
          </nav>
          <h1 className="mt-4 text-[2rem] font-bold sm:text-[2.5rem]">全部商品</h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">
            共 {products.length} 款在售商品，覆盖面体、汤底、辣油、卤味与礼盒五类。
            常温商品全国可发，现煮牛肉面仅限湖北省内。
          </p>

          {/* 分类标签（同时作为站内锚点导航） */}
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((c, i) => (
              <a
                key={c}
                href={c === "全部商品" ? "#all" : `#cat-${encodeURIComponent(c)}`}
                className={`tag transition-colors ${
                  i === 0
                    ? "border-lacquer bg-lacquer text-paper-card"
                    : "border-ink/25 text-ink-soft hover:border-ink hover:text-ink"
                }`}
              >
                {c}
              </a>
            ))}
          </div>

          {/* 物流提示 */}
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink-line pt-6 text-[0.8125rem] text-ink-mute">
            <span className="flex items-center gap-1.5">
              <Icon name="truck" width={14} height={14} className="text-lacquer" />
              {shippingPolicy.hubei}
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="credit" width={14} height={14} className="text-lacquer" />
              满 {shippingPolicy.freeShippingThreshold} 元免运费
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="shield" width={14} height={14} className="text-lacquer" />
              破损漏气包赔
            </span>
          </div>
        </div>
      </section>

      {/* 商品列表（按分类分组，利于抓取与理解） */}
      <div className="mx-auto max-w-7xl px-5 py-14">
        {categories.slice(1).map((cat) => {
          const items = products.filter((p) => p.category === cat);
          if (!items.length) return null;
          return (
            <section
              key={cat}
              id={`cat-${encodeURIComponent(cat)}`}
              className="scroll-mt-28 first:mt-0 mt-16"
            >
              <div className="flex items-baseline gap-4 border-b border-ink-line pb-4">
                <h2 className="font-display text-[1.375rem] font-bold">{cat}</h2>
                <span className="font-latin text-sm text-ink-mute">{items.length} 款</span>
                <span className="dotted-rule hidden flex-1 sm:block" />
              </div>
              <div className="stagger mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p, i) => (
                  <ProductCard key={p.slug} product={p} index={i} />
                ))}
              </div>
            </section>
          );
        })}

        <div id="all" className="scroll-mt-28" />
      </div>

      <ItemListJsonLd />
    </>
  );
}
