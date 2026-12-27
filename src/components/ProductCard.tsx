"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/data/products";
import { ProductVisual } from "@/components/ProductVisual";
import { Icon } from "@/components/Icon";
import { useCart } from "@/components/CartProvider";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add } = useCart();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const [added, setAdded] = useState(false);
  const minQty = product.minOrderQuantity ?? 1;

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
      minQty
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article
      className="card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_1px_0_rgba(25,20,16,0.06),0_24px_44px_-24px_rgba(25,20,16,0.55)]"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative flex items-center justify-center overflow-hidden bg-paper-deep/70"
      >
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={600}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="aspect-square w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <>
            <div
              className="absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(120% 90% at 50% 0%, rgba(224,162,60,0.22), transparent 62%)",
              }}
            />
            <ProductVisual
              product={product}
              size="md"
              className="relative w-[150px] transition-transform duration-500 group-hover:scale-[1.06]"
            />
          </>
        )}
        {!product.nationwide && (
          <span className="absolute left-3 top-3 tag border-lacquer/40 bg-lacquer/10 bg-paper-card/90 text-lacquer backdrop-blur-sm">
            仅省内
          </span>
        )}
        {product.originalPrice && (
          <span className="absolute right-3 top-3 tag border-ink/25 bg-ink/85 text-paper-card">
            省 {formatPrice(product.originalPrice - product.price)}
          </span>
        )}
        {minQty > 1 && (
          <span className="absolute bottom-3 left-3 tag border-ink/25 bg-ink/85 text-paper-card">
            {minQty} 盒起售
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-latin text-[0.62rem] uppercase tracking-[0.18em] text-ink-mute">
          {product.category}
        </p>
        <h3 className="mt-1.5 font-display text-[1.0625rem] font-bold leading-snug text-ink">
          <Link href={`/products/${product.slug}`} className="hover:text-lacquer">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-ink-soft">
          {product.short}
        </p>

        {product.variants.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setVariantId(v.id)}
                className={`rounded-xs border px-2.5 py-1 text-[0.72rem] transition-colors ${
                  v.id === variantId
                    ? "border-ink bg-ink text-paper-card"
                    : "border-ink-line text-ink-soft hover:border-ink/50"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-ink-line pt-4">
          <div>
            <p className="flex items-baseline gap-2">
              <span className="font-latin text-2xl text-lacquer">{formatPrice(variant.price)}</span>
              {variant.originalPrice && (
                <span className="font-latin text-sm text-ink-mute line-through">
                  {formatPrice(variant.originalPrice)}
                </span>
              )}
            </p>
            <p className="mt-0.5 text-[0.7rem] text-ink-mute">
              {variant.note ? `${variant.note} · ` : ""}
              {product.unit} / {variant.netContent ?? product.netContent}
            </p>
          </div>
          <button
            onClick={handleAdd}
            className={`btn shrink-0 px-3.5 py-2 text-[0.8125rem] ${
              added ? "btn-ink" : "btn-primary"
            }`}
            aria-label={`将 ${product.name} ${variant.label} 加入购物车`}
          >
            <Icon name={added ? "check" : "plus"} width={15} height={15} />
            {added ? "已加入" : "加购"}
          </button>
        </div>
      </div>
    </article>
  );
}
