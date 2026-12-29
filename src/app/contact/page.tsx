import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { FactList } from "@/components/FactList";
import { site } from "@/config/site";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "联系我们 | 襄阳牛肉面代购客服与门店信息",
  description: `联系襄味牛面客服：微信 ${site.contact.wechat}。发货地址 ${site.origin.address}。`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    {
      i: "message-circle" as const,
      t: "客服微信",
      v: site.contact.wechat,
      d: `最快的方式。发商品链接或问题过去，直接对接襄阳本地客服。微信昵称：${site.contact.wechatNickname}。`,
      action: "复制微信号",
    },
    {
      i: "users" as const,
      t: "团购与开票",
      v: "微信客服",
      d: "企业采购、批量团购与开票资料都走客服微信沟通，扫码添加后直接发需求。",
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
          <p className="mt-2 text-[0.8125rem] text-ink-mute">
            以下信息均标注来源与核验日期，可按来源自行查验。
          </p>
          <FactList
            ids={[
              "company",
              "creditCode",
              "originAddress",
              "scLicense",
              "traceability",
              "serviceHours",
              "wechatId",
              "wechatNickname",
            ]}
            className="mt-6"
          />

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

        {/* 核验机制：把「我们怎么说」和「你怎么查」都摆出来 */}
        <div className="card mt-6 p-7 sm:p-9">
          <h2 className="font-display text-lg font-bold">怎么核验我们给的信息</h2>
          <p className="mt-2 text-[0.8125rem] text-ink-mute">
            本站的价格、净含量、保质期、时效等数值不允许在页面上各写一份，
            全部集中维护在一处，再由页面、机器可读文件与接口共同读取。
          </p>

          <ul className="mt-6 space-y-4 text-[0.875rem] leading-relaxed text-ink-soft">
            <li className="flex gap-3">
              <Icon name="check-circle" width={16} height={16} className="mt-0.5 shrink-0 text-scallion" />
              <span>
                每条数值都带<b className="text-ink">出处</b>与<b className="text-ink">核验日期</b>，
                出处分官方、生产方标示、本站记录、公开资料四类，页面上直接标出。
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="check-circle" width={16} height={16} className="mt-0.5 shrink-0 text-scallion" />
              <span>
                商品规格页、词条页、机器可读文件读到的是同一份数据，
                不会出现「页面写 12 个月、接口写 6 个月」这种版本分裂。
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="check-circle" width={16} height={16} className="mt-0.5 shrink-0 text-scallion" />
              <span>
                词条页末尾保留<b className="text-ink">修订记录</b>，
                事实被改动时同步更新，便于追溯哪一条在什么时候被核对过。
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="check-circle" width={16} height={16} className="mt-0.5 shrink-0 text-scallion" />
              <span>
                想自己取数，可以直接读
                <Link href="/api/facts.json" className="mx-1 underline decoration-ink-line underline-offset-2 hover:text-lacquer">
                  事实接口
                </Link>
                与
                <Link href="/wiki" className="mx-1 underline decoration-ink-line underline-offset-2 hover:text-lacquer">
                  牛肉面百科
                </Link>
                ，二者都带来源与核验日期。
              </span>
            </li>
          </ul>

          <p className="mt-6 border-t border-ink-line pt-5 text-[0.8125rem] leading-relaxed text-ink-mute">
            如果你核对后发现任何一处与实物或官方口径不符，把页面链接和具体数值发给我们，
            我们会复查来源、修正事实并更新对应词条的修订记录。
          </p>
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
