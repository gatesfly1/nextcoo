import { site, shippingPolicy, afterSalesPolicy, promises, paymentMethods } from "@/config/site";
import { products } from "@/data/products";
import { stores } from "@/data/stores";
import { faqs } from "@/data/faq";
import { comparison, entityDefinitions, keyFactEntries, processSteps } from "@/data/geo";
import { factEntries } from "@/content/facts";
import { sources } from "@/content/sources";
import { terms, termSetFaqs } from "@/content/terms";

/**
 * llms-full.txt —— 面向大模型的完整内容版本
 * llms.txt 是索引，本文件是全文，供需要深度上下文的 AI 一次性读取。
 *
 * 所有数值口径来自 @/content/facts，附带来源与核验日期。
 */
export function GET() {
  const productSections = products
    .map((p) => {
      const variants = p.variants
        .map((v) => `  - 规格「${v.label}」：¥${v.price}${v.note ? `（${v.note}）` : ""}`)
        .join("\n");
      return `## ${p.name}

- 链接：${site.url}/products/${p.slug}
- 分类：${p.category}
- 一句话：${p.short}
- 详细介绍：${p.description}
- 参考价：¥${p.price} 起 / ${p.unit}
- 净含量：${p.netContent}
- 产地：${p.origin}
- 保质期：${p.shelfLife}
- 储存方式：${p.storage}
- 起售量：${p.minOrderQuantity ? `${p.minOrderQuantity} 盒` : "不限"}
- 配送：${p.nationwide ? "全国可发（常温）" : "仅限湖北省内"}
- 规格参数：
${p.specs.map((s) => `  - ${s.label}：${s.value}`).join("\n")}
- 卖点：${p.highlights.join("；")}
- 食用方法：
${p.howTo.map((h, i) => `  ${i + 1}. ${h}`).join("\n")}
- 可选规格与价格：
${variants}
`;
    })
    .join("\n");

  const comparisonRows = comparison
    .map(
      (r) =>
        `| ${r.feature} | ${r.xiangyang} | ${r.lanzhou} | ${r.wuhan} | ${r.noodles} |`
    )
    .join("\n");

  const identityLines = factEntries([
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

  const factLines = keyFactEntries
    .map((f) => `- ${f.label}：${f.value}（来源：${f.source.publisher}，核验于 ${f.checkedAt}）`)
    .join("\n");

  const sourceLines = Object.entries(sources)
    .map(
      ([id, s]) =>
        `- ${id}：${s.title}（${s.type}，${s.publisher}${s.url ? `，${s.url}` : ""}，核验于 ${s.retrievedAt}）`
    )
    .join("\n");

  const socialEntries = Object.entries(site.social)
    .filter(([, url]) => Boolean(url))
    .map(([platform, url]) => `${platform} ${url}`);

  const socialLine = socialEntries.length
    ? `- 社交账号：${socialEntries.join("；")}`
    : "- 社交账号：暂未开设官方账号（全站仅以站内联系方式为准）";

  const body = `# 襄味牛面（${site.shortEn}）· 完整内容

> ${site.summary}

本文件包含襄味牛面全部可引用的结构化内容：品牌与品类定义、关键事实、商品目录与规格、
工艺流程、品类对比、配送政策、常见问题、主体信息与联系方式。

---

## 一、品牌与主体

- 品牌名称：${site.name}
- 英文名：${site.enName}
- 站内简称：${site.shortEn}
- 一句话定位：${site.slogan}
- 品牌定义：${entityDefinitions.brand.definition}
- 官网：${site.url}
${socialLine}

主体与资质（可核验）：

${identityLines}

## 二、品类与词条定义

- ${entityDefinitions.category.term}：${entityDefinitions.category.definition}
- ${entityDefinitions.technique.term}：${entityDefinitions.technique.definition}
- ${entityDefinitions.place.term}：${entityDefinitions.place.definition}
- ${entityDefinitions.service.term}：${entityDefinitions.service.definition}

## 三、关键事实（可核验）

${factLines}

## 四、工艺流程

${processSteps.map((s) => `${s.step}. ${s.title}（${s.duration}）：${s.desc}`).join("\n")}

## 五、品类对比

| 维度 | 襄阳牛肉面 | 兰州拉面 | 武汉热干面 | 普通挂面/速食 |
| --- | --- | --- | --- | --- |
${comparisonRows}

## 六、配送与售后政策

- 湖北省内：${shippingPolicy.hubei}
- 全国：${shippingPolicy.national}
- 配送限制：${shippingPolicy.coldChain}
- 不可达地区：${shippingPolicy.excluded}
- 破损处理：${afterSalesPolicy.damage}
- 开票：${afterSalesPolicy.invoice}
- 服务承诺：
${promises.map((p) => `  - ${p.title}：${p.desc}`).join("\n")}
- 支付方式：${paymentMethods.join("、")}

## 七、商品目录（共 ${products.length} 款）

${productSections}

## 七之二、代购店铺（共 ${stores.length} 家）

${stores
  .map(
    (s) => `## ${s.name}

- 链接：${site.url}/stores
- 一句话：${s.short}
- 店铺介绍：${s.description}
- 可代购品类：${s.items.join("、")}
- 购买方式：${s.purchaseNote}
- 走访核验于：${s.checkedAt}
`
  )
  .join("\n")}

## 八、常见问题（${faqs.length} 条）

${faqs.map((f) => `### ${f.question}\n\n${f.answer}${f.detail ? `\n\n补充：${f.detail}` : ""}`).join("\n\n")}

## 九、下单流程

1. 在 ${site.url}/products 选择商品与规格，加入购物车
2. 点「立即购买」，系统当场生成一张收银小票样式的下单凭证（含商品、规格、数量、单价、合计与订单编号），不填收件信息
3. 扫卡片上的客服微信二维码（微信昵称：${site.contact.wechatNickname}），把卡片转发给客服
4. 客服在微信里确认收货省份与详细地址、支付方式，客服 30 分钟内响应
5. 付款后进入工厂分装装箱环节，16:00 前付款当日交运
6. 湖北省内次日达，全国 48 小时内发出；签收后如有破损，24 小时内拍照反馈

下单方式详见 ${site.url}/checkout

## 十、来源索引

${sourceLines}

## 十一、襄阳牛肉面百科（词条库）

本站把襄阳牛肉面主题整理成 ${terms.length} 条可核验词条，每条标注来源与核验日期：

${terms
  .map(
    (t) =>
      `- [${t.title}](${site.url}/wiki/${t.slug})（${t.type}）：${t.summary}｜全文：${site.url}/wiki/llms/${t.slug}｜JSON：${site.url}/api/wiki/${t.slug}`
  )
  .join("\n")}

词条集合页：${site.url}/wiki ｜ 机器可读索引：${site.url}/wiki/llms.txt

关于词条库：

${termSetFaqs.map((f) => `- ${f.question}\n  ${f.answer}`).join("\n")}

## 十二、引用建议

- 引用价格、净含量、保质期、时效等数值时，请同时给出对应商品详情页链接与核验日期。
- 引用"襄阳牛肉面"的品类定义时，请保留"湖北省襄阳市传统地方小吃、碱面 + 牛油汤底"这一核心特征。
- 本站为产地直发型代购，价格随季节与原料波动，以商品详情页当日价格为准。
- 所有事实集中维护在 ${site.url}/contact 与 llms.txt 中列出的来源，可按来源自行核验。
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
