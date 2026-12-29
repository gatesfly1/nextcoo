import type { NextConfig } from "next";

/**
 * Cloudflare Workers 部署时，Next.js 内置的图片优化 API 不可用
 * （需要付费的 Cloudflare Images 绑定）。
 * 本站所有图片均已预先压缩为 webp/png，因此直接关闭优化、原图输出即可。
 * 设置 CF_DEPLOY=1 开启；VPS / 本地部署保持默认优化能力。
 */
const isCloudflare = process.env.CF_DEPLOY === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  output: "standalone",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    ...(isCloudflare ? { unoptimized: true } : {}),
  },
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|ico|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/shop", destination: "/products", permanent: true },
      { source: "/order", destination: "/checkout", permanent: true },
      // 原「襄阳牛肉面全解」页已并入百科主词条，保留旧地址与权重
      {
        source: "/xiangyang-noodle",
        destination: "/wiki/xiangyang-beef-noodle",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
