"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { ShareCardModal } from "@/components/ShareCardModal";
import { formatPrice } from "@/data/products";
import { shippingPolicy } from "@/config/site";
import { Icon } from "@/components/Icon";

export function CartPage() {
  const { items, subtotal, count, setQty, remove, ready } = useCart();
  const [cardOpen, setCardOpen] = useState(false);

  if (!ready) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-24 text-center text-ink-mute">
        正在载入购物车…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-dashed border-ink-line text-ink-mute">
          <Icon name="shopping-cart" width={26} height={26} />
        </span>
        <h1 className="mt-6 text-[1.5rem] font-bold">购物车是空的</h1>
        <p className="mt-3 text-[0.9375rem] text-ink-soft">挑一碗带回家</p>
        <Link href="/products" className="btn btn-primary mt-8">
          浏览全部商品
          <Icon name="arrow-right" width={16} height={16} />
        </Link>
      </div>
    );
  }

  const shipping =
    subtotal >= shippingPolicy.freeShippingThreshold ? 0 : shippingPolicy.baseShippingFee;

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 lg:py-16">
      <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
        <Link href="/" className="hover:text-lacquer">
          首页
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">购物车</span>
      </nav>
      <h1 className="mt-4 text-[2rem] font-bold sm:text-[2.25rem]">
        购物车
        <span className="ml-3 font-latin text-lg text-ink-mute">{count} 件</span>
      </h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ul className="divide-y divide-ink-line border-y border-ink-line">
            {items.map((item) => (
              <li key={`${item.slug}-${item.variantId}`} className="py-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="font-display text-[1.0625rem] font-bold">
                      <Link
                        href={`/products/${item.slug}`}
                        className="transition-colors hover:text-lacquer"
                      >
                        {item.name}
                      </Link>
                    </h2>
                    <p className="mt-1.5 text-[0.8125rem] text-ink-mute">{item.variantLabel}</p>
                    {!item.nationwide && (
                      <span className="mt-2 inline-block tag border-lacquer/40 bg-lacquer/10 text-lacquer">
                        仅限湖北省内配送
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="flex items-center rounded-xs border border-ink-line">
                      <button
                        onClick={() => setQty(item.slug, item.variantId, item.qty - 1)}
                        className="grid h-9 w-9 place-items-center transition-colors hover:bg-paper-deep"
                        aria-label="减少数量"
                      >
                        <Icon name="minus" width={14} height={14} />
                      </button>
                      <span className="w-9 text-center font-latin text-sm">{item.qty}</span>
                      <button
                        onClick={() => setQty(item.slug, item.variantId, item.qty + 1)}
                        className="grid h-9 w-9 place-items-center transition-colors hover:bg-paper-deep"
                        aria-label="增加数量"
                      >
                        <Icon name="plus" width={14} height={14} />
                      </button>
                    </div>
                    <span className="w-24 text-right font-latin text-lg">
                      {formatPrice(item.price * item.qty)}
                    </span>
                    <button
                      onClick={() => remove(item.slug, item.variantId)}
                      className="text-ink-mute transition-colors hover:text-lacquer"
                      aria-label={`移除 ${item.name}`}
                    >
                      <Icon name="trash-2" width={16} height={16} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <Link href="/products" className="btn btn-ghost mt-6">
            <Icon name="chevron-left" width={16} height={16} />
            继续挑选
          </Link>
        </div>

        <aside className="lg:col-span-4">
          <div className="card sticky top-28 p-7">
            <h2 className="font-display text-lg font-bold">费用明细</h2>
            <dl className="mt-5 space-y-2.5 text-[0.875rem]">
              <div className="flex justify-between">
                <dt className="text-ink-soft">商品小计</dt>
                <dd className="font-latin">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-soft">运费</dt>
                <dd className="font-latin">
                  {shipping === 0 ? <span className="text-scallion">免运费</span> : formatPrice(shipping)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-ink-line pt-3">
                <dt className="font-display text-base font-bold">合计</dt>
                <dd className="font-latin text-2xl text-lacquer">
                  {formatPrice(subtotal + shipping)}
                </dd>
              </div>
            </dl>
            <button onClick={() => setCardOpen(true)} className="btn btn-primary mt-6 w-full py-3">
              <Icon name="qr-code" width={16} height={16} />
              生成下单卡片
            </button>
            <p className="mt-4 text-[0.72rem] leading-relaxed text-ink-mute">
              单笔满 {shippingPolicy.freeShippingThreshold} 元免运费。
              {shippingPolicy.hubei}
            </p>
          </div>
        </aside>
      </div>

      <ShareCardModal
        open={cardOpen}
        onClose={() => setCardOpen(false)}
        items={items.map((item) => ({
          name: item.name,
          variantLabel: item.variantLabel,
          price: item.price,
          qty: item.qty,
          image: item.image,
        }))}
      />
    </div>
  );
}
