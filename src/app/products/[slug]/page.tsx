import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/ProductDetail";
import { ProductCard } from "@/components/ProductCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { getProduct, getRelated, products } from "@/data/products";
import { site, shippingPolicy } from "@/config/site";
import { BreadcrumbJsonLd, HowToJsonLd, ProductJsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "商品不存在" };

  const desc = `${product.short} ${product.origin}发货，单笔满${shippingPolicy.freeShippingThreshold}元免运费。`;

  return {
    title: `${product.name} - 襄阳牛肉面代购`,
    description: desc,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.name} | ${site.name}`,
      description: desc,
      url: `${site.url}/products/${product.slug}`,
      images: [
        {
          url: product.image ?? "/og-image.png",
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
    other: {
      "product:brand": site.name,
      "product:price:amount": product.price.toFixed(2),
      "product:price:currency": "CNY",
      "product:availability": product.stock > 0 ? "in stock" : "out of stock",
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelated(slug, 3);

  const breadcrumbs = [
    { name: "首页", url: site.url },
    { name: "全部商品", url: `${site.url}/products` },
    { name: product.name, url: `${site.url}/products/${product.slug}` },
  ];

  // 商品级 FAQ：由商品数据自动生成，保证与详情页内容一致
  const productFaqs = [
    {
      question: `${product.name} 保质期多久？`,
      answer: `${product.name} 的保质期为 ${product.shelfLife}。储存方式：${product.storage}。`,
      category: "品质" as const,
    },
    {
      question: `${product.name} 发货到哪些地方？`,
      answer: product.nationwide
        ? `${product.name} 为常温商品，全国大部分地区可发。${shippingPolicy.national}。`
        : `${product.name} 为鲜品/现煮商品，仅限湖北省内配送：${shippingPolicy.hubei}。`,
      category: "物流" as const,
    },
    {
      question: `${product.name} 的净含量和规格是多少？`,
      answer: `${product.name} 净含量为 ${product.netContent}，产地${product.origin}。${product.specs
        .map((s) => `${s.label}：${s.value}`)
        .join("；")}。`,
      category: "产品" as const,
    },
    {
      question: `${product.name} 怎么吃？`,
      answer: product.howTo.join(" "),
      category: "产品" as const,
    },
  ];

  return (
    <>
      <div className="mx-auto max-w-7xl px-5 py-8">
        {/* 面包屑 */}
        <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
          <Link href="/" className="hover:text-lacquer">
            首页
          </Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-lacquer">
            全部商品
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>
      </div>

      <ProductDetail product={product} />

      {/* 商品 FAQ */}
      <section className="mx-auto mt-20 max-w-4xl px-5">
        <h2 className="text-center text-[1.5rem] font-bold sm:text-[1.75rem]">
          关于这件商品的常见问题
        </h2>
        <div className="mt-10">
          <FaqAccordion items={productFaqs} />
        </div>
      </section>

      {/* 相关推荐 */}
      <section className="mx-auto mt-20 max-w-7xl px-5">
        <div className="flex items-baseline gap-4 border-b border-ink-line pb-4">
          <h2 className="font-display text-[1.375rem] font-bold">搭配这些更好吃</h2>
          <span className="dotted-rule hidden flex-1 sm:block" />
        </div>
        <div className="stagger mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* 交付与保障 */}
      <section className="mx-auto mt-20 max-w-7xl px-5">
        <div className="grid gap-px overflow-hidden rounded-lg border border-ink-line bg-ink-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: "truck", t: "发货时效", d: shippingPolicy.hubei },
            { i: "shield", t: "破损包赔", d: "汤包破漏、玻璃瓶碎裂，24 小时内拍照即补发或全额退款。" },
            { i: "award", t: "资质可查", d: "SC 食品生产许可随箱附带，每批次留样可追溯。" },
            {
              i: "message-circle",
              t: "选购咨询",
              d: `客服微信 ${site.contact.wechat}，${site.contact.serviceHours} 在线。`,
            },
          ].map((x) => (
            <div key={x.t} className="bg-paper-card p-6">
              <span className="grid h-10 w-10 place-items-center rounded-sm bg-lacquer/10 text-lacquer">
                <Icon name={x.i as never} width={18} height={18} />
              </span>
              <h3 className="mt-4 font-display text-base font-bold">{x.t}</h3>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-soft">{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <ProductJsonLd slug={product.slug} />
      <HowToJsonLd
        name={`如何食用 ${product.name}`}
        description={product.howTo.join(" ")}
        steps={product.howTo}
      />
      <BreadcrumbJsonLd items={breadcrumbs} />
    </>
  );
}
