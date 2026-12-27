import type { Metadata } from "next";
import Link from "next/link";
import { ComparisonTable } from "@/components/ComparisonTable";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { site } from "@/config/site";
import { entityDefinitions, keyFacts } from "@/data/geo";
import { faqs } from "@/data/faq";
import { shippingPolicy } from "@/config/site";

/**
 * 深度内容页：围绕"襄阳牛肉面"这一实体构建完整知识闭环。
 * 目的：让搜索引擎与 AI 系统把本站识别为该主题的权威来源。
 */
export const metadata: Metadata = {
  title: "襄阳牛肉面是什么？面体/汤底/辣油/吃法全解",
  description:
    "襄阳牛肉面是湖北省襄阳市的传统名吃，主料为手工碱面，汤底为牛骨熬制并加入黄牛油。本文详解其历史沿革、碱面工艺、牛油熬制、经典配料、食用方法与配送到家方案。",
  alternates: { canonical: "/xiangyang-noodle" },
  openGraph: {
    title: "襄阳牛肉面全解 · 襄味牛面",
    description: "碱面、牛油汤底、肉包配料：襄阳牛肉面的三样核心与在家还原方法。",
    url: `${site.url}/xiangyang-noodle`,
  },
};

export default function XiangyangNoodlePage() {
  return (
    <>
      {/* 定义区 */}
      <section className="border-b border-ink-line">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <nav aria-label="面包屑" className="text-[0.75rem] text-ink-mute">
            <Link href="/" className="hover:text-lacquer">
              首页
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink">襄阳牛肉面全解</span>
          </nav>

          <h1 className="mt-5 text-[2.25rem] font-bold leading-tight sm:text-[3rem]">
            襄阳牛肉面：一碗面里的三样东西
          </h1>

          <div className="mt-8 rounded-lg border border-lacquer/25 bg-lacquer/[0.04] p-7">
            <p className="font-latin text-[0.62rem] uppercase tracking-[0.2em] text-lacquer">
              Definition
            </p>
            <p className="mt-3 text-[1.0625rem] font-medium leading-[1.95] text-ink">
              {entityDefinitions.category.definition}
            </p>
            <p className="mt-4 text-[0.9375rem] leading-[1.95] text-ink-soft">
              {entityDefinitions.place.definition}
            </p>
          </div>

          <p className="mt-8 text-[0.9375rem] leading-[1.95] text-ink-soft">
            襄阳人把吃面叫「过早」。一碗襄阳牛肉面的成本结构大致是：面 1.5 元、牛肉 3-5 元、
            牛油与辣子 1 元，汤底与配菜平摊 1-2 元，堂食 10-15 元一碗。
            这个价格结构决定了它不可能成为全国性的连锁快餐，却非常适合以产地代购的形式
            走向全国——我们把它做成了 9 元与 12 元两档的成品面，走向全国。
          </p>
        </div>
      </section>

      {/* 三样东西 */}
      <section className="border-b border-ink-line bg-paper-card">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
            一、碱面：一切差别的起点
          </h2>
          <p className="mt-7 text-[0.9375rem] leading-[1.95] text-ink-soft">
            {entityDefinitions.technique.definition}
          </p>
          <p className="mt-4 text-[0.9375rem] leading-[1.95] text-ink-soft">
            食用碱（碳酸钠）会破坏面粉中的蛋白质结构，让面团更劲道、面条更黄。
            这带来两个直接结果：面条挂汤能力更强，入口有「牙签感」；煮面时的汤更浑厚。
            襄阳碱面通常切到约 2 毫米，比武汉热干面的面更粗一点，比兰州拉面细一点。
          </p>

          <h2 className="rule-accent mt-14 inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
            二、牛油汤底：襄阳面的底味
          </h2>
          <p className="mt-7 text-[0.9375rem] leading-[1.95] text-ink-soft">
            襄阳牛肉面的汤底与其他地方的关键差别在于「黄牛油」。牛油在锅里化开后是汤底的底味，
            再配上独立包装的调味粉包一起煮开，汤色奶白、入口先是浓郁的油脂香，
            随后是调味料的厚重感。与麻辣烫式重辣重油不同，襄阳面的辣是「香」的，牛油香比辣味更早抵达。
          </p>
          <p className="mt-4 text-[0.9375rem] leading-[1.95] text-ink-soft">
            我们把它做成独立的牛油包与调味粉包：牛油怕氧化，调味粉怕受潮，分装才能在常温运输中
            各自保持状态。你收到后只需一包面、一包牛油、一包调味粉，450ml 水煮沸 1 分钟，
            就能还原一碗浓白的襄阳面。
          </p>

          <h2 className="rule-accent mt-14 inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
            三、油辣子：襄阳面的灵魂
          </h2>
          <p className="mt-7 text-[0.9375rem] leading-[1.95] text-ink-soft">
            油辣子由本地红辣椒与本地黄牛板油一同下锅，文火慢熬 4 小时。熬制过程中辣椒的
            焦香与牛油的脂香充分融合，成品色泽红亮、油面微微挂稠，随牛油包一同装进面盒里。
          </p>
          <p className="mt-4 text-[0.9375rem] leading-[1.95] text-ink-soft">
            一碗面的辣度，取决于调味包的量而不取决于辣椒的量。所以第一次吃建议从半勺开始，
            加到一勺就已经是襄阳小面馆的标准口味了。
          </p>

          <h2 className="rule-accent mt-14 inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
            四、经典配料
          </h2>
          <dl className="mt-7 grid gap-5 sm:grid-cols-2">
            {[
              ["卤牛肉", "黄牛腱子整块卤制，切片码在面上，酱香微辣带回甘。"],
              ["牛杂", "牛肠、牛肚、牛筋，襄阳人早餐的第二选择，可做牛杂面。"],
              ["海带", "爽脆海带吸足牛油汤，是襄阳人冬天里的第一碗热汤。"],
              ["葱花与油辣子", "最后撒一把葱花，一勺油辣子，趁热拌开。"],
            ].map(([k, v]) => (
              <div key={k} className="border-l-2 border-lacquer/40 pl-4">
                <dt className="font-display text-[1.0625rem] font-bold">{k}</dt>
                <dd className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-soft">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="rule-accent mt-14 inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
            五、在家还原一碗襄阳牛肉面
          </h2>
          <ol className="mt-7 space-y-4">
            {[
              "锅中加足量水烧至完全沸腾，碱面下锅后用筷子沿一个方向挑散，防止粘连。",
              "大火煮 6-8 分钟，至七成熟略带硬芯，捞出用凉开水冲凉后放入碗中待用。",
              "另取约 450ml 水烧开，加入调味粉包煮沸 1 分钟，依次倒入牛油包与肉包。",
              "把煮好的面条放入汤料中煮至沸腾，可按口味加香菜、豆芽，趁热拌开。",
            ].map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-latin text-lg text-lacquer/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.9375rem] leading-relaxed text-ink-soft">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-md bg-paper-deep/60 px-5 py-4 text-[0.875rem] leading-relaxed text-ink-soft">
            <strong className="text-ink">包装推荐配方：</strong>
            干碱面 120 克 + 调味粉包、牛油包、蔬菜包各一份 + 牛肉包（或牛杂包、海带包）一份，
            汤水约 450ml。这一份就是一碗完整的襄阳牛肉面。
          </p>
        </div>
      </section>

      {/* 对比 */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
          六、与其它名面的差别
        </h2>
        <p className="mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">
          同样是「面 + 调味」，差别几乎全部落在面体与汤底上。
        </p>
        <div className="mt-10">
          <ComparisonTable />
        </div>
      </section>

      {/* 工艺 */}
      <section className="border-y border-ink-line bg-paper-card">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
            七、从麦粉到你家餐桌
          </h2>
          <div className="mt-10">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      {/* 事实 + 配送 */}
      <section className="mx-auto max-w-4xl px-5 py-16">
        <h2 className="rule-accent inline-block text-[1.5rem] font-bold sm:text-[1.75rem]">
          八、代购与配送
        </h2>
        <dl className="mt-8 grid gap-x-8 gap-y-4 border-y border-ink-line py-8 sm:grid-cols-2">
          {keyFacts.slice(0, 8).map((f) => (
            <div key={f.label}>
              <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-ink-mute">
                {f.label}
              </dt>
              <dd className="mt-1 text-[0.875rem] text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[0.9375rem] leading-relaxed text-ink-soft">
          {shippingPolicy.hubei}。{shippingPolicy.national}。
          {shippingPolicy.coldChain}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/products" className="btn btn-primary">
            选购襄阳牛肉面
            <Icon name="arrow-right" width={16} height={16} />
          </Link>
          <Link href="/process" className="btn btn-ghost">
            代购流程
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink-line bg-paper-deep/40">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <h2 className="text-center text-[1.5rem] font-bold sm:text-[1.75rem]">
            相关问题
          </h2>
          <div className="mt-10">
            <FaqAccordion items={faqs.slice(0, 7)} />
          </div>
          <div className="mt-8 text-center">
            <Link href="/faq" className="btn btn-ghost">
              查看全部问题
            </Link>
          </div>
        </div>
      </section>

      <FaqJsonLd items={faqs.slice(0, 7)} />
      <BreadcrumbJsonLd
        items={[
          { name: "首页", url: site.url },
          { name: "襄阳牛肉面全解", url: `${site.url}/xiangyang-noodle` },
        ]}
      />
    </>
  );
}
