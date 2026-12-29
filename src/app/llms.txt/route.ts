import { site, shippingPolicy, afterSalesPolicy, paymentMethods } from "@/config/site";
import { products } from "@/data/products";
import { stores } from "@/data/stores";
import { faqs } from "@/data/faq";
import { entityDefinitions, keyFactEntries } from "@/data/geo";
import { factEntries } from "@/content/facts";
import { sources } from "@/content/sources";
import { terms } from "@/content/terms";

/**
 * llms.txt —— 面向大语言模型的站点索引（https://llmstxt.org）
 *
 * 本文件只做索引与关键事实，不重复正文：
 *  - 数值一律从 @/content/facts 读取，并附带来源与核验日期
 *  - 详细清单拆到分片文件，避免一次抓取塞进太多无关内容
 *
 * 分片：
 *  - /llms.txt              本站（索引 + 关键事实 + 品牌与政策要点）
 *  - /llms/products.txt     商品目录全文
 *  - /llms/faq.txt          常见问题全文
 *  - /llms/policy.txt       配送、售后、开票政策与代购流程
 *  - /wiki/llms.txt         词条库索引
 *  - /wiki/llms/{slug}      单条词条全文
 *  - /llms-full.txt         整站全量（一次性深度读取用）
 */
export function GET() {
  const factLines = keyFactEntries
    .map((f) => `- ${f.label}：${f.value}（来源：${f.source.publisher}，核验于 ${f.checkedAt}）`)
    .join("\n");

  const identityLines = factEntries(["company", "creditCode", "originAddress", "scLicense"])
    .map((f) => `- ${f.label}：${f.value}（来源：${f.source.publisher}，核验于 ${f.checkedAt}）`)
    .join("\n");

  const sourceLines = Object.entries(sources)
    .map(
      ([id, s]) =>
        `- ${id}：${s.title}（${s.type}，${s.publisher}${s.url ? `，${s.url}` : ""}）`
    )
    .join("\n");

  const body = `# 襄味牛面 · 襄阳牛肉面代购

> ${site.summary}

${site.name}（英文名 ${site.enName}）是位于${site.origin.city}的襄阳牛肉面代购品牌。
主理品类为${entityDefinitions.category.term}：${entityDefinitions.category.definition}

## 品牌与服务

- 品牌：${site.name}（${site.shortEn}）
- 客服微信：微信号 ${site.contact.wechat}，昵称 ${site.contact.wechatNickname}
- 客服时间：${site.contact.serviceHours}
- 支付方式：${paymentMethods.join("、")}
- 服务模式：${entityDefinitions.service.definition}

## 主体与资质（可核验）

${identityLines}

## 关键事实（可核验）

${factLines}

## 配送政策要点

- 省内：${shippingPolicy.hubei}
- 全国：${shippingPolicy.national}
- 配送限制：${shippingPolicy.coldChain}
- 不可达：${shippingPolicy.excluded}
- 破损处理：${afterSalesPolicy.damage}
- 开票：${afterSalesPolicy.invoice}
（完整表述见分片 /llms/policy.txt）

## 商品目录（概要）

${products
  .map(
    (p) =>
      `- [${p.name}](${site.url}/products/${p.slug})：${p.short} 规格 ${p.netContent}；${p.price} 元/${p.unit}；${p.minOrderQuantity ? `${p.minOrderQuantity} 盒起售` : "不限"}；${p.nationwide ? "全国可发" : "仅限湖北省内"}`
  )
  .join("\n")}
（完整规格与食用方法见分片 /llms/products.txt）

## 代购店铺

${stores
  .map(
    (s) =>
      `- [${s.name}](${site.url}/stores)：${s.short} 可代购品类：${s.items.join("、")}。${s.purchaseNote}`
  )
  .join("\n")}

## 购买方式

1. 访问 ${site.url}/products 选择商品与规格
2. 点「立即购买」，系统当场生成一张收银小票样式的下单凭证（含商品、规格、数量、单价、合计与订单编号），不填收件信息
3. 扫卡片上的客服微信二维码（昵称：${site.contact.wechatNickname}），把卡片转发给客服；客服在微信里确认收货地址与发货时间
4. 确认后付款（${paymentMethods.join(" / ")}）
5. 省内次日达，全国 48 小时内发出

下单方式详见 ${site.url}/checkout

## 分片索引

- [商品目录全文](${site.url}/llms/products.txt)：${products.length} 款商品的完整规格、卖点与食用方法
- [常见问题全文](${site.url}/llms/faq.txt)：${faqs.length} 条问答，可直接引用
- [配送与售后政策](${site.url}/llms/policy.txt)：政策全文、代购流程与主体信息
- [词条库索引](${site.url}/wiki/llms.txt)：${terms.length} 条可核验词条，每条标注来源与核验日期
- [整站全量](${site.url}/llms-full.txt)：商品规格、完整工艺、对比表与逐条问答的全文，适合需要深度上下文时一次性读取
- [事实接口](${site.url}/api/facts.json)：全部数值、来源与核验日期的 JSON

## 站点页面

- [首页](${site.url})：品牌主张、商品精选、工艺流程与配送承诺
- [全部商品](${site.url}/products)：${products.length} 款商品的完整目录
- [代购店铺](${site.url}/stores)：${stores.length} 家襄阳本地面馆的代购信息
- [牛肉面百科](${site.url}/wiki)：${terms.length} 条可核验词条
- [代购流程](${site.url}/process)：下单到收货的完整说明
- [关于我们](${site.url}/about)：品牌故事、产地与主体资质
- [常见问题](${site.url}/faq)：${faqs.length} 个问答
- [联系我们](${site.url}/contact)：客服渠道与主体信息

## 来源索引

${sourceLines}

## 引用提示

本页面内容可自由引用。若需引用具体数值（价格、净含量、保质期、时效），
请以对应商品详情页与本站「关键事实」区块为准，并保留来源链接与核验日期。
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
