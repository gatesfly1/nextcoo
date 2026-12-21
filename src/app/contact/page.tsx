import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { site } from "@/config/site";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "联系我们 | 襄阳牛肉面代购客服与门店信息",
  description: `联系襄味牛面客服：微信 ${site.contact.wechat}，电话 ${site.contact.phone}。发货地址 ${site.origin.address}。`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    {
      i: "message-circle" as const,
      t: "客服微信",
      v: site.contact.wechat,
      d: "最快的方式。发商品链接或问题过去，直接对接襄阳本地客服。",
      action: "复制微信号",
    },
    {
      i: "phone" as const,
      t: "客服电话",
      v: site.contact.phone,
      d: "下单后 30 分钟内会来电确认，售后问题也打这个号。",
      action: "拨打电话",
    },
    {
      i: "users" as const,
      t: "团购与开票",
      v: "微信客服",
      d: "企业采购、礼品定制与开票资料都走客服微信沟通，扫码添加后直接发需求。",
      action: "复制微信号",
    },
    {
      i: "map-pin" as const,
      t: "发货仓库",
      v: site.origin.address,
      d: "襄阳本地可直接到仓自提，请提前一天联系。",
      action: "查看位置",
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
            <span className="text-ink">联系我们</span>
          </nav>
          <h1 className="mt-5 text-[2.25rem] font-bold sm:text-[3rem]">联系我们</h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.9] text-ink-soft">
            客服服务时间 {site.contact.serviceHours}。襄阳本地的工作时间更早，
            一般早上 8 点就有人回消息。
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <div className="grid gap-6 sm:grid-cols-2">
          {channels.map((c) => (
            <div key={c.t} className="card p-7">
              <span className="grid h-11 w-11 place-items-center rounded-sm bg-lacquer/10 text-lacquer">
                <Icon name={c.i} width={19} height={19} />
              </span>
              <h2 className="mt-5 font-display text-base font-bold">{c.t}</h2>
              <p className="mt-2 font-latin text-[1.0625rem] text-lacquer">{c.v}</p>
              <p className="mt-3 text-[0.875rem] leading-relaxed text-ink-soft">{c.d}</p>
            </div>
          ))}
        </div>

        {/* 主体信息 */}
        <div className="card mt-10 p-7 sm:p-9">
          <h2 className="font-display text-lg font-bold">主体信息</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {[
              ["品牌名称", site.name],
              ["运营主体", site.contact.company],
              ["统一社会信用代码", site.contact.creditCode],
              ["发货地", `${site.origin.province} ${site.origin.city} ${site.origin.district}`],
              ["客服服务时间", site.contact.serviceHours],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-4 border-b border-ink-line pb-3">
                <dt className="w-32 shrink-0 text-[0.8125rem] text-ink-mute">{k}</dt>
                <dd className="text-[0.875rem] text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className="btn btn-primary">
              去选购
              <Icon name="arrow-right" width={16} height={16} />
            </Link>
            <Link href="/faq" className="btn btn-ghost">
              先看常见问题
            </Link>
          </div>
        </div>
      </section>

      <BreadcrumbJsonLd
        items={[
          { name: "首页", url: site.url },
          { name: "联系我们", url: `${site.url}/contact` },
        ]}
      />
    </>
  );
}
