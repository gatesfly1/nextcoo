import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/config/site";
import { CartProvider } from "@/components/CartProvider";
import { CartDrawer } from "@/components/CartDrawer";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OrganizationJsonLd, WebSiteJsonLd, LocalBusinessJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · 襄阳牛肉面代购 | 手工碱面 · 牛油辣子 · 全国代发`,
    template: `%s | ${site.name}`,
  },
  description: site.summary,
  keywords: [
    "襄阳牛肉面",
    "襄阳牛肉面代购",
    "襄阳碱面",
    "牛油辣子",
    "襄阳牛杂面",
    "襄阳特产代购",
    "牛肉面礼盒",
    "襄阳面代发",
    "襄味牛面",
  ],
  authors: [{ name: site.contact.company }],
  creator: site.contact.company,
  publisher: site.contact.company,
  applicationName: site.name,
  category: "food",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} · 襄阳牛肉面代购`,
    description: site.summary,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "襄味牛面 · 襄阳牛肉面代购",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · 襄阳牛肉面代购`,
    description: site.summary,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "CN-42",
    "geo.placename": "湖北省襄阳市",
    "geo.position": `${site.origin.geo.lat};${site.origin.geo.lng}`,
    "ICBM": `${site.origin.geo.lat}, ${site.origin.geo.lng}`,
    "applicable-device": "pc,mobile",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4ece0" },
    { media: "(prefers-color-scheme: dark)", color: "#191410" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <head>
        {/* 供大语言模型抓取的站点说明文件（llmstxt.org 规范） */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs 站点说明" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLMs 完整内容" />
      </head>
      <body className="flex min-h-full flex-col">
        <OrganizationJsonLd />
        <LocalBusinessJsonLd />
        <WebSiteJsonLd />
        <CartProvider>
          <Header />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
