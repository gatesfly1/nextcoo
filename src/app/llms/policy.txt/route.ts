import { site, shippingPolicy, afterSalesPolicy, promises, paymentMethods } from "@/config/site";
import { factEntries } from "@/content/facts";
import { sources } from "@/content/sources";

/**
 * /llms/policy.txt —— 配送、售后与主体信息分片
 */
export function GET() {
  const identity = factEntries([
    "company",
    "creditCode",
    "originAddress",
    "scLicense",
    "traceability",
    "serviceHours",
    "wechatId",
    "wechatNickname",
  ])
    .map((f) => `- ${f.label}：${f.value}（来源：${f.source.publisher}，核验于 ${f.checkedAt}）`)
    .join("\n");

  const body = `# 襄味牛面 · 配送、售后与主体信息

> 本分片给出政策全文与可核验的主体信息，数值以事实层为准。

## 配送政策

- 湖北省内：${shippingPolicy.hubei}
- 全国：${shippingPolicy.national}
- 配送限制：${shippingPolicy.coldChain}
- 不可达地区：${shippingPolicy.excluded}

## 售后与开票

- 破损处理：${afterSalesPolicy.damage}
- 开票：${afterSalesPolicy.invoice}
- 售后期限：7 天内非质量问题可申请退换，食品类需保持未拆封
- 支付方式：${paymentMethods.join("、")}

## 服务承诺

${promises.map((p) => `- ${p.title}：${p.desc}`).join("\n")}

## 代购流程

1. 在 ${site.url}/products 选择商品与规格，加入购物车
2. 点「立即购买」，系统当场生成一张收银小票样式的下单凭证（含商品、规格、数量、单价、合计与订单编号），不填收件信息
3. 扫卡片上的客服微信二维码，把卡片转发给客服
4. 客服在微信里确认收货省份与详细地址、支付方式，30 分钟内响应
5. 付款后进入工厂分装装箱环节，16:00 前付款当日交运
6. 湖北省内次日达，全国 48 小时内发出；签收后如有破损，24 小时内拍照反馈

下单方式详见 ${site.url}/checkout

## 主体与资质（可核验）

${identity}

## 来源索引

${Object.entries(sources)
  .map(
    ([id, s]) =>
      `- ${id}：${s.title}（${s.type}，${s.publisher}${s.url ? `，${s.url}` : ""}，核验于 ${s.retrievedAt}）`
  )
  .join("\n")}

## 相关页面

- 代购流程：${site.url}/process
- 联系我们：${site.url}/contact
- 事实接口：${site.url}/api/facts.json
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
