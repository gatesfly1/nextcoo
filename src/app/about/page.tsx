import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { site } from "@/config/site";
import { entityDefinitions } from "@/data/geo";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "关于襄味牛面 | 襄阳牛肉面代购品牌故事",
  description:
    "襄味牛面是一家专注襄阳牛肉面代购的湖北本土品牌。了解襄阳牛肉面的历史、碱面工艺、牛油辣子熬制与我们的产地直发模式。",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-ink-line">
        <div className="mx-auto max-w-4xl px-5 py-16 lg:py-20">
          <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
            <Link href="/" className="hover:text-lacquer">
              首页
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">关于我们</span>
          </nav>
          <h1 className="mt-5 text-[2.25rem] font-bold leading-tight sm:text-[3rem]">
            我们做的事很简单：
            <br />
            把襄阳那碗面，送到你手上
          </h1>
          <p className="mt-7 text-[1.0625rem] leading-[1.95] text-ink-soft">
            {entityDefinitions.brand.definition}
          </p>
        </div>
      </section>

      {/* 品牌缘起 */}
      <section className="mx-auto max-w-4xl px-5 py-16">
        <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
          缘起
        </h2>
        <div className="mt-7 space-y-5 text-[0.9375rem] leading-[1.95] text-ink-soft">
          <p>
            襄阳人吃面有个习惯叫「过早」——天不亮，街边的面馆就支起了锅。碱面下锅，牛油化开，
            一勺红油辣子浇上去，端上来的热气能把半条街熏醒。这碗面单价 10 到 15 块，
            是襄阳人一天里最便宜也最扎实的一顿。
          </p>
          <p>
            但对大多数外省人来说，「去襄阳吃碗面」是一趟需要请假、订票、住宿的旅行。
            我们做过统计：为了这一碗面往返的交通与住宿开销，通常是面本身的 50 倍以上。
            所以我们决定做代购——用一次网购的成本，把襄阳的味道送到你家门口。
          </p>
          <p>
            难的是「还原度」。刚出锅的碱面在长途运输里会吸水变软，辣油会在常温下失去香气。
            所以我们做了三件事：让襄阳本地作坊当天压制当天封装；把汤底熬成可浓缩的高汤膏；
            辣油用当地黄牛板油慢熬 4 小时并真空避光灌装。
          </p>
        </div>
      </section>

      {/* 三样东西 */}
      <section className="border-y border-ink-line bg-paper-card">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
            决定一碗襄阳面好不好吃的三样东西
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              {
                n: "01",
                t: "碱面",
                d: "加食用碱手工压制，呈淡金黄色。它比普通挂面更筋道也更挂汤，是襄阳面有别于其它地面的根本。",
                i: "layers" as const,
              },
              {
                n: "02",
                t: "牛油骨汤",
                d: "牛筒骨熬 12 小时，滤渣后加入黄牛油。汤色奶白，喝完不齁口，这是汤底的底味。",
                i: "activity" as const,
              },
              {
                n: "03",
                t: "牛油辣子",
                d: "本地红辣椒与本地黄牛板油同锅慢熬 4 小时。辣味温和而持久，牛油香比辣味先到。",
                i: "sun" as const,
              },
            ].map((x, i) => (
              <Reveal key={x.n} delay={i * 90}>
                <span className="font-latin text-3xl text-lacquer/30">{x.n}</span>
                <span className="mt-4 grid h-10 w-10 place-items-center rounded-sm bg-lacquer/10 text-lacquer">
                  <Icon name={x.i} width={18} height={18} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold">{x.t}</h3>
                <p className="mt-2.5 text-[0.875rem] leading-relaxed text-ink-soft">{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 产地 */}
      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
              产地
            </h2>
            <p className="mt-7 text-[0.9375rem] leading-[1.95] text-ink-soft">
              {entityDefinitions.place.definition}
            </p>
            <p className="mt-4 text-[0.9375rem] leading-[1.95] text-ink-soft">
              我们的面品与汤底来自襄阳市襄城区的本地作坊，现煮面由襄阳市区的合作小面馆出品。
              所有合作方均持有 SC 食品生产许可，每批次留样可追溯，出厂前提供第三方检测报告。
            </p>
          </div>

          <div className="card p-7">
            <h3 className="font-display text-base font-bold">主体信息</h3>
            <dl className="mt-5 space-y-3.5 text-[0.875rem]">
              {[
                ["品牌", site.name],
                ["运营主体", site.contact.company],
                ["统一社会信用代码", site.contact.creditCode],
                ["发货地址", site.origin.address],
                ["客服电话", site.contact.phone],
                ["客服微信", site.contact.wechat],
                ["服务时间", site.contact.serviceHours],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4 border-b border-ink-line pb-3 last:border-0 last:pb-0">
                  <dt className="w-32 shrink-0 text-ink-mute">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 承诺 */}
      <section className="border-t border-ink-line bg-paper-deep/50">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
            我们的三条底线
          </h2>
          <ol className="mt-9 space-y-6">
            {[
              {
                t: "不加不该加的东西",
                d: "面体只有小麦粉、食用碱和水。辣子只有辣椒、牛油、盐和芝麻。不使用防腐剂、增稠剂或香精。",
              },
              {
                t: "时间不打折",
                d: "辣子必须熬满 4 小时，骨汤必须熬满 12 小时。宁可少发货，也不缩短熬制时间。",
              },
              {
                t: "破损必须赔",
                d: "汤包漏了、瓶子碎了，24 小时内拍照反馈，直接补发或全额退款，不需要把破损商品寄回来。",
              },
            ].map((x, i) => (
              <Reveal as="li" key={x.t} delay={i * 80} className="flex gap-5">
                <span className="font-latin text-2xl text-lacquer/35">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">{x.t}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-5 py-16 text-center">
        <Link href="/products" className="btn btn-primary px-7 py-3">
          看看都有什么
          <Icon name="arrow-right" width={17} height={17} />
        </Link>
      </div>

      <BreadcrumbJsonLd
        items={[
          { name: "首页", url: site.url },
          { name: "关于我们", url: `${site.url}/about` },
        ]}
      />
    </>
  );
}
