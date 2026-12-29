import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ShareCardPreview } from "@/components/ShareCard";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { BreadcrumbJsonLd, HowToJsonLd } from "@/components/JsonLd";
import { products } from "@/data/products";
import { site, paymentMethods } from "@/config/site";
import { facts, minOrderQuantity } from "@/content/facts";

export const metadata: Metadata = {
  title: "下单方式 | 襄阳牛肉面代购怎么下单、微信下单流程",
  description:
    "襄阳牛肉面代购的下单方式：选好商品与规格后点「立即购买」，系统直接生成一张带商品清单与二维码的收银小票，扫小票上的二维码添加客服微信，客服确认收货地址与发货时间后付款。",
  alternates: { canonical: "/checkout" },
  openGraph: {
    title: "下单方式 | 襄阳牛肉面代购",
    description: "不填表单，点「立即购买」直接生成带二维码的收银小票，扫一扫就能下单。",
    url: `${site.url}/checkout`,
  },
};

/** 下单流程步骤，同时用于 HowTo 结构化数据 */
const steps = [
  {
    t: "选商品与规格",
    d: `在商品页挑好面品与规格，确认起售数量与价格。三款襄阳面均为 ${minOrderQuantity} 盒起售，数量低于起售量无法下单。`,
    i: "shopping-cart" as const,
  },
  {
    t: "点「立即购买」，直接出卡",
    d: "不填收件人、不填地址、不填电话。点一下「立即购买」，系统当场生成一张收银小票样式的下单凭证：上面写清商品、规格、数量、单价、合计与订单编号。",
    i: "file" as const,
  },
  {
    t: "扫小票上的二维码",
    d: `小票下方是客服微信二维码。扫一扫添加客服（微信：${facts.wechatNickname.value}），把小票转发过去即可，不用再敲一遍商品清单。`,
    i: "qr-code" as const,
  },
  {
    t: "客服核对清单与地址",
    d: "客服在微信里跟你确认收货省份与详细地址，以及是否需要开票。湖北省内 16:00 前确认当日发出。",
    i: "message-circle" as const,
  },
  {
    t: "付款、发货、售后",
    d: "确认无误后付款出库：省内次日达，全国其他地区 48 小时内发出。签收后如有破漏或口味问题，24 小时内拍照反馈，直接补发或全额退款。",
    i: "truck" as const,
  },
];

/** 卡片样例：用一个真实商品展示卡片长什么样 */
const sampleProduct = products[0];
const sampleQty = sampleProduct.minOrderQuantity ?? 1;

export default function OrderGuidePage() {
  const sampleItems = [
    {
      name: sampleProduct.name,
      variantLabel: `${sampleProduct.variants[0].label} · ${sampleProduct.netContent}`,
      price: sampleProduct.variants[0].price,
      qty: sampleQty,
      image: sampleProduct.image,
    },
  ];
  const sampleSubtotal = sampleProduct.variants[0].price * sampleQty;

  return (
    <>
      {/* 标题区 */}
      <section className="border-b border-ink-line">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
            <Link href="/" className="hover:text-lacquer">
              首页
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">下单方式</span>
          </nav>
          <h1 className="mt-5 text-[2.25rem] font-bold leading-tight sm:text-[3rem]">
            不填表单，出一张小票就够了
          </h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.9] text-ink-soft">
            襄阳牛肉面代购走的是微信人工接单：选好商品点「立即购买」，系统当场生成一张带商品清单和二维码的收银小票，你把小票发给客服就算下单完成。
            收货地址与付款在微信里确认，避免我们收集你填错的表单。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className="btn btn-primary">
              去挑面
              <Icon name="arrow-right" width={16} height={16} />
            </Link>
            <a href="#qr" className="btn btn-ghost">
              看客服二维码
            </a>
          </div>
        </div>
      </section>

      {/* 五步流程 */}
      <section className="mx-auto max-w-4xl px-5 py-16">
        <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
          五步下单
        </h2>
        <ol className="mt-10 space-y-6">
          {steps.map((x, i) => (
            <Reveal as="li" key={x.t} delay={i * 70}>
              <div className="card flex gap-5 p-6 sm:p-7">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-lacquer/10 text-lacquer">
                  <Icon name={x.i} width={19} height={19} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">{x.t}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{x.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* 卡片样例 */}
      <section className="border-y border-ink-line bg-paper-card">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
            下单小票长这样
          </h2>
          <p className="mt-5 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">
            小票是收银小票的竖长条比例（9:16）：抬头是品牌与订单编号，中间是你选的商品、规格、数量与合计，下方是客服微信二维码。生成后可以直接保存成图片，发给客服。
          </p>
          <div className="mt-10 flex justify-center overflow-hidden rounded-lg border border-ink-line bg-paper p-4 sm:p-6">
            <div className="w-full max-w-[380px]">
              <ShareCardPreview
                items={sampleItems}
                subtotal={sampleSubtotal}
                wechatName={facts.wechatNickname.value}
                slogan={site.slogan}
              />
            </div>
          </div>
          <p className="mt-6 text-[0.8125rem] text-ink-mute">
            小票上的商品、规格、数量与合计会按你实际选择的内容实时生成，订单编号用于客服和你对单。
          </p>
        </div>
      </section>

      {/* 客服二维码 */}
      <section id="qr" className="mx-auto max-w-4xl px-5 py-16">
        <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
          客服微信
        </h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-block rounded-lg border border-ink-line bg-white p-4">
              <Image
                src="/img/wechat-qr.png"
                alt={`襄味牛面客服微信二维码，微信名：${facts.wechatNickname.value}`}
                width={656}
                height={656}
                sizes="(max-width: 1024px) 80vw, 320px"
                className="h-auto w-full max-w-[320px]"
              />
            </div>
            <p className="mt-4 text-[0.8125rem] text-ink-mute">
              微信昵称：{facts.wechatNickname.value}（微信号 {site.contact.wechat}）· 扫码添加，备注「襄阳牛肉面」优先通过
            </p>
          </div>

          <div className="lg:col-span-7">
            <dl className="divide-y divide-ink-line border-y border-ink-line">
              {[
                ["客服微信", `${facts.wechatNickname.value}（扫码添加）`],
                ["在线时间", site.contact.serviceHours],
                ["发货仓", site.origin.address],
                ["支付方式", paymentMethods.join("、")],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-6 py-3.5">
                  <dt className="w-24 shrink-0 text-[0.8125rem] text-ink-mute">{k}</dt>
                  <dd className="text-[0.875rem] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[0.8125rem] leading-relaxed text-ink-mute">
              扫码后把下单小票转发给客服即可，客服会先核对清单与地址，再和你确认发货时间；确认后付款，我们按小票上的商品备货出库。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/products" className="btn btn-primary">
                去挑面
                <Icon name="arrow-right" width={16} height={16} />
              </Link>
              <Link href="/process" className="btn btn-ghost">
                看完整代购流程
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 常见追问 */}
      <section className="border-t border-ink-line bg-paper-card">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
            关于下单的常见追问
          </h2>
          <dl className="mt-10 divide-y divide-ink-line border-y border-ink-line">
            {[
              [
                "一定要加微信才能下单吗？",
                "是。下单小票本身不是支付入口，小票上的二维码是客服微信；添加后把小票发过去，客服确认清单与地址，你再付款。全程在微信里完成，我们不留存你的表单信息。",
              ],
              [
                "小票能保存下来吗？",
                "能。点「立即购买」后会弹出小票，点「保存小票图片」即可下载成 PNG（2 倍分辨率），发微信、存相册都行。",
              ],
              [
                "购物车里多件商品怎么下单？",
                "购物车页点「生成下单卡片」，一次生成一张包含全部商品的小票；商品较多时小票只列前 4 件，其余数量会在小票上标注，客服会跟你核对完整清单。",
              ],
              [
                "下单后多久发货？",
                "客服确认并收款后当日交运：湖北省内 16:00 前确认的当日发出、次日达，全国其他地区 48 小时内发出，节假日提前 3 天公告排期。",
              ],
            ].map(([q, a]) => (
              <div key={q} className="py-5">
                <dt className="font-display text-base font-bold">{q}</dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <HowToJsonLd
        name="襄阳牛肉面代购下单方式"
        description="在襄味牛面选购襄阳牛肉面代购商品后，点「立即购买」生成带二维码的收银小票，扫小票上的二维码添加客服微信，客服确认收货地址与发货时间后付款发货。"
        steps={steps.map((s) => `${s.t}：${s.d}`)}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "首页", url: site.url },
          { name: "下单方式", url: `${site.url}/checkout` },
        ]}
      />
    </>
  );
}
