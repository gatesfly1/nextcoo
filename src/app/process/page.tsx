import type { Metadata } from "next";
import Link from "next/link";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { shippingPolicy } from "@/config/site";
import { site } from "@/config/site";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "代购流程 | 襄阳牛肉面代购如何下单与配送",
  description:
    "襄阳牛肉面代购的完整流程：产地直采、当天压制封装、按单分装出库、省内次日达与全国48小时代发，以及免邮门槛、破损包赔与开票规则。",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  const flow = [
    {
      t: "1. 生成下单卡片",
      d: "在本站选择商品与规格，点「立即购买」或「生成下单卡片」，当场生成一张收银小票样式的下单凭证（含订单编号），无需填写任何表单。",
      i: "shopping-cart" as const,
    },
    {
      t: "2. 扫码联系客服",
      d: "扫卡片下方的客服微信二维码（微信名：盖茨飞），把卡片发给客服；客服在 30 分钟内确认收货地址、运费、辣度偏好与支付方式。",
      i: "message-circle" as const,
    },
    {
      t: "3. 产地现做现装",
      d: "襄阳本地作坊按单压制碱面、现熬辣油、当日分装；现煮面由合作小面馆现做，汤面分离打包。",
      i: "layers" as const,
    },
    {
      t: "4. 出库与物流",
      d: "16:00 前付款的订单当日交运。湖北省内次日达，全国其他地区 48 小时内发出。",
      i: "truck" as const,
    },
    {
      t: "5. 收货与售后",
      d: "签收后如有破漏、漏气或口味问题，24 小时内拍照反馈，直接补发或全额退款。",
      i: "shield" as const,
    },
  ];

  return (
    <>
      <section className="border-b border-ink-line">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
            <Link href="/" className="hover:text-lacquer">
              首页
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">代购流程</span>
          </nav>
          <h1 className="mt-5 text-[2.25rem] font-bold leading-tight sm:text-[3rem]">
            从下单到吃上，五步
          </h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.9] text-ink-soft">
            我们不做「先卖后压」，所有面体都在你下单之后的当天压制、封装、出库。
          </p>
        </div>
      </section>

      {/* 五步流程 */}
      <section className="mx-auto max-w-4xl px-5 py-16">
        <ol className="space-y-6">
          {flow.map((x, i) => (
            <Reveal as="li" key={x.t} delay={i * 70}>
              <div className="card flex gap-5 p-6 sm:p-7">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-lacquer/10 text-lacquer">
                  <Icon name={x.i} width={19} height={19} />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold">{x.t}</h2>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{x.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* 工艺 */}
      <section className="border-y border-ink-line bg-paper-card">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
            面品是怎么来的
          </h2>
          <div className="mt-10">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      {/* 配送规则表 */}
      <section className="mx-auto max-w-4xl px-5 py-16">
        <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
          配送规则
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-[0.875rem]">
            <caption className="sr-only">襄阳牛肉面代购的配送范围、时效、运费与生鲜限制规则</caption>
            <thead>
              <tr>
                <th scope="col" className="border-b-2 border-ink pb-3 pr-4 font-display text-base">
                  项目
                </th>
                <th scope="col" className="border-b-2 border-ink pb-3 pr-4 font-display text-base">
                  规则
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["湖北省内时效", shippingPolicy.hubei],
                ["全国时效", shippingPolicy.national],
                ["免邮门槛", `单笔订单满 ${shippingPolicy.freeShippingThreshold} 元免运费，未满收取 ${shippingPolicy.baseShippingFee} 元基础运费`],
                ["生鲜与现煮限制", shippingPolicy.coldChain],
                ["不可达地区", shippingPolicy.excluded],
                ["破损处理", "签收后 24 小时内拍照反馈，直接补发或全额退款，无需寄回"],
                ["售后期限", "7 天内非质量问题可申请退换，食品类需保持未拆封"],
                ["支付方式", "微信支付、支付宝、银行卡、企业对公转账"],
                ["发票", "电子普通发票 3 个工作日内通过客服微信发送；专用发票需提前提供开票资料"],
              ].map(([k, v]) => (
                <tr key={k}>
                  <th scope="row" className="border-b border-ink-line py-4 pr-4 align-top font-medium text-ink">
                    {k}
                  </th>
                  <td className="border-b border-ink-line py-4 pr-4 align-top text-ink-soft">
                    {v}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/products" className="btn btn-primary">
            开始下单
            <Icon name="arrow-right" width={16} height={16} />
          </Link>
          <Link href="/faq" className="btn btn-ghost">
            看常见问题
          </Link>
        </div>
      </section>

      <BreadcrumbJsonLd
        items={[
          { name: "首页", url: site.url },
          { name: "代购流程", url: `${site.url}/process` },
        ]}
      />
    </>
  );
}
