"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { ShareCardModal } from "@/components/ShareCardModal";
import { formatPrice } from "@/data/products";
import { shippingPolicy } from "@/config/site";
import { Icon } from "@/components/Icon";

export function CartDrawer() {
  const { items, open, toggle, setQty, remove, subtotal, count } = useCart();
  const [cardOpen, setCardOpen] = useState(false);

  const freeShippingGap = shippingPolicy.freeShippingThreshold - subtotal;
  const progress = Math.min(
    100,
    (subtotal / shippingPolicy.freeShippingThreshold) * 100
  );

  return (
    <>
      {/* 遮罩 */}
      <div
        onClick={() => toggle(false)}
        className={`fixed inset-0 z-50 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* 抽屉 */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-[26rem] flex-col bg-paper-card shadow-[-20px_0_60px_-30px_rgba(25,20,16,0.6)] transition-transform duration-350 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="购物车"
        aria-hidden={!open}
      >
        <header className="flex items-center justify-between border-b border-ink-line px-5 py-4">
          <h2 className="font-display text-base font-bold">
            购物车
            {count > 0 && (
              <span className="ml-2 font-latin text-sm text-ink-mute">({count})</span>
            )}
          </h2>
          <button
            onClick={() => toggle(false)}
            className="grid h-8 w-8 place-items-center rounded-sm transition-colors hover:bg-paper-deep"
            aria-label="关闭购物车"
          >
            <Icon name="x" width={18} height={18} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-dashed border-ink-line text-ink-mute">
              <Icon name="shopping-cart" width={22} height={22} />
            </span>
            <p className="text-sm text-ink-mute">购物车还是空的</p>
            <Link href="/products" onClick={() => toggle(false)} className="btn btn-ink text-sm">
              去挑一碗
              <Icon name="arrow-right" width={15} height={15} />
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-ink-line overflow-y-auto px-5">
              {items.map((item) => (
                <li key={`${item.slug}-${item.variantId}`} className="py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold">{item.name}</p>
                      <p className="mt-0.5 text-[0.72rem] text-ink-mute">{item.variantLabel}</p>
                      {!item.nationwide && (
                        <span className="mt-1.5 inline-block tag border-lacquer/40 bg-lacquer/10 text-lacquer">
                          仅限湖北省内
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => remove(item.slug, item.variantId)}
                      className="shrink-0 text-ink-mute transition-colors hover:text-lacquer"
                      aria-label={`移除 ${item.name}`}
                    >
                      <Icon name="trash-2" width={15} height={15} />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center rounded-xs border border-ink-line">
                      <button
                        onClick={() => setQty(item.slug, item.variantId, item.qty - 1)}
                        className="grid h-8 w-8 place-items-center transition-colors hover:bg-paper-deep"
                        aria-label="减少数量"
                      >
                        <Icon name="minus" width={14} height={14} />
                      </button>
                      <span className="w-9 text-center font-latin text-sm">{item.qty}</span>
                      <button
                        onClick={() => setQty(item.slug, item.variantId, item.qty + 1)}
                        className="grid h-8 w-8 place-items-center transition-colors hover:bg-paper-deep"
                        aria-label="增加数量"
                      >
                        <Icon name="plus" width={14} height={14} />
                      </button>
                    </div>
                    <span className="font-latin text-sm">{formatPrice(item.price * item.qty)}</span>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-ink-line px-5 py-4">
              {/* 免邮进度 */}
              <div className="mb-4">
                <p className="text-[0.72rem] text-ink-mute">
                  {freeShippingGap > 0 ? (
                    <>
                      再买{" "}
                      <span className="font-latin text-lacquer">
                        {formatPrice(freeShippingGap)}
                      </span>{" "}
                      免 {shippingPolicy.freeShippingThreshold} 元运费
                    </>
                  ) : (
                    <span className="text-scallion">已满足免邮门槛，全国包邮</span>
                  )}
                </p>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-paper-deep">
                  <div
                    className="h-full rounded-full bg-lacquer transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-sm text-ink-soft">合计</span>
                <span className="font-latin text-2xl text-lacquer">{formatPrice(subtotal)}</span>
              </div>
              <button
                onClick={() => {
                  toggle(false);
                  setCardOpen(true);
                }}
                className="btn btn-primary mt-4 w-full"
              >
                <Icon name="qr-code" width={16} height={16} />
                生成下单卡片
              </button>
              <Link
                href="/products"
                onClick={() => toggle(false)}
                className="btn btn-ghost mt-2 w-full text-[0.8125rem]"
              >
                继续挑选
              </Link>
            </footer>
          </>
        )}
      </aside>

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
    </>
  );
}
