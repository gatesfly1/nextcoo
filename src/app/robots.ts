import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/**
 * robots.txt
 *
 * 目标：让主流 AI 引擎能抓取本百科内容用于「检索与引用」，
 * 同时明确拒绝纯训练用途的爬虫。两者 UA 常同名，因此必须分开声明：
 *
 * - 引用型（放行）：OAI-SearchBot、ChatGPT-User、ClaudeBot、Claude-SearchBot、
 *   PerplexityBot、Google-Extended、meta-externalagent、Bytespider 等
 * - 训练型（拒绝）：GPTBot、anthropic-ai、CCBot、Amazonbot 等
 *
 * 注意：Cloudflare 托管的 robots.txt 段会插在本文件之前，并对同名 UA 追加
 * Disallow，因此托管段仍需在后台把引用型爬虫移出封禁名单。
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // 购物车与下单凭证页无检索价值，机器不必抓取
        disallow: ["/cart", "/checkout"],
        other: {
          // llms.txt 规范：声明机器可读内容索引的位置
          "Llms-Txt": `${site.url}/llms.txt`,
        },
      },
      {
        // 引用型 AI 爬虫：放行，供检索与生成答案时引用
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "GoogleOther",
          "Google-CloudVertexBot",
          "GoogleNotebookLM",
          "Applebot-Extended",
          "Applebot",
          "meta-externalagent",
          "meta-externalfetcher",
          "MistralAI-User",
          "Kimi-User",
          "DuckAssistBot",
          "Bytespider",
          "cohere-ai",
          "YouBot",
        ],
        allow: "/",
      },
      {
        // 纯训练用途爬虫：拒绝用于训练，内容可引用但不进入训练集
        userAgent: [
          "GPTBot",
          "anthropic-ai",
          "CCBot",
          "Amazonbot",
          "Diffbot",
          "SemrushBot",
          "AhrefsBot",
        ],
        disallow: "/",
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
