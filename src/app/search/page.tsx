import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "商品搜索 | 襄阳牛肉面代购",
  description: "搜索襄味牛面的全部商品：碱面、牛油辣子、浓缩骨汤、卤牛肉、牛杂汤底、现煮牛肉面与礼盒。",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();

  const results = query
    ? products.filter((p) => {
        const hay = [
          p.name,
          p.short,
          p.description,
          p.category,
          p.netContent,
          p.origin,
          ...p.highlights,
          ...p.specs.map((s) => `${s.label}${s.value}`),
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(query.toLowerCase());
      })
    : [];

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:py-16">
      <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
        <Link href="/" className="hover:text-lacquer">
          首页
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">搜索</span>
      </nav>

      <h1 className="mt-4 text-[2rem] font-bold sm:text-[2.25rem]">
        {query ? `“${query}” 的搜索结果` : "搜索商品"}
      </h1>

      <form action="/search" method="get" className="mt-6 flex max-w-xl gap-2">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="输入关键词，如：牛油辣子、碱面、礼盒"
          className="flex-1 rounded-sm border border-ink-line bg-paper-card px-4 py-3 text-[0.9375rem] outline-none focus:border-ink"
          aria-label="搜索商品"
        />
        <button type="submit" className="btn btn-ink">
          搜索
        </button>
      </form>

      {query && (
        <p className="mt-6 text-[0.875rem] text-ink-mute">
          找到 {results.length} 个相关商品。
          {results.length === 0 && (
            <>
              {" "}
              <Link href="/products" className="text-lacquer hover:underline">
                浏览全部商品
              </Link>
            </>
          )}
        </p>
      )}

      {results.length > 0 && (
        <div className="stagger mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
