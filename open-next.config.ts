import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext（Cloudflare Workers）配置
 * 文档：https://opennext.js.org/cloudflare
 *
 * 本站为纯展示 + 无状态接口（不落库、不用 ISR），
 * 因此不启用 R2 增量缓存，直接用内置缓存即可。
 */
export default defineCloudflareConfig({});
