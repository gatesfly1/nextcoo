"use client";

import { useState } from "react";
import Image from "next/image";
import type { Product } from "@/data/products";
import { formatPrice } from "@/data/products";
import { ProductVisual } from "@/components/ProductVisual";
import { Icon } from "@/components/Icon";
import { useCart } from "@/components/CartProvider";
import { ShareCardModal } from "@/components/ShareCardModal";
import { shippingPolicy } from "@/config/site";
import { facts } from "@/content/facts";

export function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const minQty = product.minOrderQuantity ?? 1;
  const [qty, setQty] = useState(minQty);
  const [added, setAdded] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const saved = variant.originalPrice ? variant.originalPrice - variant.price : 0;
  /** 当前规格对应的净含量：规格自带优先，否则回退到商品级 */
  const currentNetContent = variant.netContent ?? product.netContent;

  const handleAdd = () => {
    add(
      {
        slug: product.slug,
        variantId: variant.id,
        name: product.name,
        variantLabel: variant.label,
        price: variant.price,
        nationwide: product.nationwide,
        image: product.image,
        minQty,
      },
      qty
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section className="mx-auto max-w-7xl px-5 pb-8">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* 左：视觉 */}
        <div className="lg:col-span-6">
          <div
            className="relative overflow-hidden rounded-lg border border-ink-line bg-paper-card p-10"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 0%, rgba(224,162,60,0.20), transparent 62%), #fbf6ee",
            }}
          >
            <div className="flex justify-center">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  width={720}
                  height={720}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full max-w-[460px] rounded-md object-cover object-top"
                  priority
                />
              ) : (
                <ProductVisual product={product} size="lg" className="w-[280px] max-w-full" />
              )}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t border-ink-line pt-5 text-[0.72rem] text-ink-mute">
              <span className="flex items-center gap-1.5">
                <Icon name="map-pin" width={13} height={13} />
                {product.origin}
              </span>
              <span className="text-ink-line">|</span>
              <span className="flex items-center gap-1.5">
                <Icon name="layers" width={13} height={13} />
                {product.category}
              </span>
              <span className="text-ink-line">|</span>
              <span className="flex items-center gap-1.5">
                <Icon name="shield" width={13} height={13} />
                {facts.scLicense.value}
              </span>
            </div>
          </div>

          {/* 规格表：结构化数据，便于 AI 与搜索引擎抽取参数 */}
          <div className="mt-8">
            <h2 className="font-display text-base font-bold">规格参数</h2>
            <dl className="mt-4 divide-y divide-ink-line border-y border-ink-line">
              {product.specs.map((s) => (
                <div key={s.label} className="flex gap-6 py-3">
                  <dt className="w-28 shrink-0 text-[0.8125rem] text-ink-mute">{s.label}</dt>
                  <dd className="text-[0.875rem] text-ink">{s.value}</dd>
                </div>
              ))}
              <div className="flex gap-6 py-3">
                <dt className="w-28 shrink-0 text-[0.8125rem] text-ink-mute">净含量</dt>
                <dd className="text-[0.875rem] text-ink">{currentNetContent}</dd>
              </div>
              <div className="flex gap-6 py-3">
                <dt className="w-28 shrink-0 text-[0.8125rem] text-ink-mute">保质期</dt>
                <dd className="text-[0.875rem] text-ink">{product.shelfLife}</dd>
              </div>
              <div className="flex gap-6 py-3">
                <dt className="w-28 shrink-0 text-[0.8125rem] text-ink-mute">储存方式</dt>
                <dd className="text-[0.875rem] text-ink">{product.storage}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* 右：购买 */}
        <div className="lg:col-span-6">
          <p className="font-latin text-[0.65rem] uppercase tracking-[0.2em] text-ink-mute">
            {product.category}
          </p>
          <h1 className="mt-2.5 text-[1.75rem] font-bold leading-tight sm:text-[2.125rem]">
            {product.name}
          </h1>
          <p className="mt-4 text-[0.9375rem] leading-[1.9] text-ink-soft">{product.description}</p>

          {/* 卖点 */}
          <ul className="mt-6 space-y-2">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-[0.875rem] text-ink">
                <Icon name="check-circle" width={16} height={16} className="mt-0.5 shrink-0 text-scallion" />
                {h}
              </li>
            ))}
          </ul>

          {/* 规格选择 */}
          <div className="mt-8">
            <p className="text-[0.8125rem] font-medium text-ink-soft">
              规格
              <span className="ml-2 text-ink-mute">{variant.label}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setVariantId(v.id)}
                  className={`rounded-sm border px-4 py-2.5 text-left transition-all ${
                    v.id === variantId
                      ? "border-ink bg-ink text-paper-card"
                      : "border-ink-line text-ink-soft hover:border-ink/50"
                  }`}
                  aria-pressed={v.id === variantId}
                >
                  <span className="block text-[0.8125rem]">{v.label}</span>
                  <span
                    className={`mt-0.5 block font-latin text-xs ${
                      v.id === variantId ? "text-paper/70" : "text-ink-mute"
                    }`}
                  >
                    {formatPrice(v.price)}
                    {v.note ? ` · ${v.note}` : ""}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 价格 */}
          <div className="mt-8 border-y border-ink-line py-6">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="font-latin text-[2.5rem] leading-none text-lacquer">
                {formatPrice(variant.price)}
              </span>
              {variant.originalPrice && (
                <span className="font-latin text-lg text-ink-mute line-through">
                  {formatPrice(variant.originalPrice)}
                </span>
              )}
              {saved > 0 && (
                <span className="tag border-lacquer/40 bg-lacquer/10 text-lacquer">
                  立省 {formatPrice(saved)}
                </span>
              )}
            </div>
            <p className="mt-2 text-[0.78rem] text-ink-mute">
              {product.unit} · {currentNetContent}
            </p>
            {minQty > 1 && (
              <p className="mt-2 flex items-center gap-1.5 text-[0.78rem] text-lacquer">
                <Icon name="info" width={13} height={13} />
                {minQty} 盒起售，下单即发 {minQty} 盒
              </p>
            )}
          </div>

          {/* 数量 + 加入购物车 */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-sm border border-ink-line">
              <button
                onClick={() => setQty((q) => Math.max(minQty, q - 1))}
                disabled={qty <= minQty}
                className="grid h-11 w-11 place-items-center transition-colors hover:bg-paper-deep disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent"
                aria-label="减少数量"
              >
                <Icon name="minus" width={15} height={15} />
              </button>
              <span className="w-10 text-center font-latin text-base">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                className="grid h-11 w-11 place-items-center transition-colors hover:bg-paper-deep"
                aria-label="增加数量"
              >
                <Icon name="plus" width={15} height={15} />
              </button>
            </div>
            <button onClick={handleAdd} className="btn btn-primary h-11 flex-1 px-7 sm:flex-none">
              <Icon name={added ? "check" : "shopping-cart"} width={17} height={17} />
              {added ? "已加入购物车" : "加入购物车"}
            </button>
            <button
              onClick={() => setCardOpen(true)}
              className="btn btn-ghost h-11 border-lacquer/50 px-7 text-lacquer sm:flex-none"
            >
              <Icon name="qr-code" width={17} height={17} />
              立即购买
            </button>
          </div>
          <p className="mt-3 text-[0.75rem] text-ink-mute">
            不填表单：点「立即购买」直接生成下单卡片，扫卡片上的二维码联系客服微信下单。
          </p>

          {/* 配送与承诺 */}
          <ul className="mt-8 space-y-3 border-t border-ink-line pt-6 text-[0.8125rem] text-ink-soft">
            <li className="flex gap-2.5">
              <Icon name="truck" width={15} height={15} className="mt-0.5 shrink-0 text-lacquer" />
              <span>{product.nationwide ? shippingPolicy.national : shippingPolicy.hubei}</span>
            </li>
            <li className="flex gap-2.5">
              <Icon name="thermometer" width={15} height={15} className="mt-0.5 shrink-0 text-lacquer" />
              <span>{shippingPolicy.coldChain}</span>
            </li>
            <li className="flex gap-2.5">
              <Icon name="rotate-ccw" width={15} height={15} className="mt-0.5 shrink-0 text-lacquer" />
              <span>签收后 24 小时内拍照反馈破损，直接补发或全额退款。</span>
            </li>
          </ul>

          {/* 吃法 */}
          <div className="mt-8 rounded-md border border-ink-line bg-paper-card p-6">
            <h2 className="flex items-center gap-2 font-display text-base font-bold">
              <Icon name="activity" width={16} height={16} className="text-lacquer" />
              怎么吃
            </h2>
            <ol className="mt-4 space-y-3">
              {product.howTo.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 font-latin text-sm text-lacquer/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.875rem] leading-relaxed text-ink-soft">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* 商品原图详情 */}
      {product.detailImages?.map((src) => (
        <section key={src} className="mx-auto mt-10 max-w-3xl">
          <h2 className="font-display text-base font-bold">商品原图</h2>
          <Image
            src={src}
            alt={`${product.name} 商品详情原图`}
            width={751}
            height={src.includes("beef-noodle-detail") ? 8657 : 6998}
            sizes="(max-width: 768px) 100vw, 768px"
            className="mt-4 h-auto w-full rounded-md border border-ink-line"
          />
        </section>
      ))}

      {/* 下单小票：选好规格点「立即购买」直接出票，不填表单 */}
      <ShareCardModal
        open={cardOpen}
        onClose={() => setCardOpen(false)}
        items={[
          {
            name: product.name,
            variantLabel: `${variant.label} · ${currentNetContent}`,
            price: variant.price,
            qty,
            image: product.image,
          },
        ]}
      />
    </section>
  );
}
