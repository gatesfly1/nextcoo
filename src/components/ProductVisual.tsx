import type { Product } from "@/data/products";

/**
 * 商品视觉：用纯 SVG 生成"一碗面"的图形化插画
 * 相比占位图更具品牌辨识度，且零外部图片请求。
 */
export function ProductVisual({
  product,
  className = "",
  size = "md",
}: {
  product: Product;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const { base, broth, accent } = product.visual;
  const dim = size === "lg" ? 260 : size === "md" ? 200 : 140;

  return (
    <svg
      viewBox="0 0 200 200"
      width={dim}
      height={dim}
      className={className}
      role="img"
      aria-label={`${product.name} 商品示意图`}
    >
      <defs>
        <radialGradient id={`bowl-${product.slug}`} cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor={broth} stopOpacity="0.35" />
          <stop offset="100%" stopColor={broth} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`noodle-${product.slug}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={base} />
          <stop offset="100%" stopColor={accent} stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* 光晕 */}
      <circle cx="100" cy="100" r="92" fill={`url(#bowl-${product.slug})`} />

      {/* 碗 */}
      <path
        d="M32 100h136c0 33-30 58-68 58s-68-25-68-58z"
        fill="#1b1511"
        opacity="0.92"
      />
      <path
        d="M32 100h136c0 6-.7 11.6-2 17H34c-1.3-5.4-2-11-2-17z"
        fill="#f4ece0"
        opacity="0.18"
      />
      {/* 碗沿 */}
      <rect x="26" y="93" width="148" height="11" rx="5.5" fill="#2b231c" />
      <rect x="26" y="93" width="148" height="4" rx="2" fill="#f4ece0" opacity="0.22" />

      {/* 汤面 */}
      <ellipse cx="100" cy="93" rx="66" ry="15" fill={broth} />
      <ellipse cx="100" cy="91" rx="58" ry="11" fill={base} opacity="0.45" />

      {/* 面条 */}
      <g stroke={`url(#noodle-${product.slug})`} strokeWidth="3.4" strokeLinecap="round" fill="none">
        <path d="M58 90c10-8 22-6 28 1s20 8 26-1" />
        <path d="M62 84c9-7 20-5 26 2s21 7 27-2" />
        <path d="M70 96c8 5 17 4 23-1s18-5 24 1" />
      </g>

      {/* 配料：牛肉 / 辣子点缀 */}
      <circle cx="76" cy="86" r="8.5" fill={accent} opacity="0.9" />
      <circle cx="76" cy="86" r="4.5" fill={base} opacity="0.35" />
      <circle cx="122" cy="90" r="7" fill={accent} opacity="0.75" />
      <circle cx="100" cy="82" r="6" fill={base} opacity="0.9" />

      {/* 葱花 */}
      <g fill="#5c7a45">
        <circle cx="63" cy="92" r="2" />
        <circle cx="136" cy="88" r="2" />
        <circle cx="110" cy="96" r="1.8" />
      </g>

      {/* 热气 */}
      <g stroke="#f4ece0" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4">
        <path d="M82 72c-5-7 5-11 0-19" />
        <path d="M100 66c-5-8 5-12 0-21" />
        <path d="M118 72c-5-7 5-11 0-19" />
      </g>
    </svg>
  );
}
