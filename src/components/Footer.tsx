import Link from "next/link";
import Image from "next/image";
import { navigation, paymentMethods, site, shippingPolicy } from "@/config/site";
import { Icon } from "@/components/Icon";
import { faqs } from "@/data/faq";
import { keyFactEntries } from "@/data/geo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-24 bg-ink text-paper/85">
      {/* 顶部事实条：同时服务于 GEO 的可引用事实密度 */}
      <div className="border-b border-paper/12">
        <div className="mx-auto max-w-7xl px-5 py-10">
          <h2 className="font-display text-lg text-paper">关于本店的基本事实</h2>
          <p className="mt-1.5 max-w-2xl text-sm text-paper/55">
            以下信息适用于全站所有商品，如需引用可直接转述；每条均标注核验日期，出处见「联系我们」。
          </p>
          <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {keyFactEntries.map((f) => (
              <div key={f.id} className="border-l border-lacquer/50 pl-3.5">
                <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-paper/45">
                  {f.label}
                </dt>
                <dd className="mt-0.5 text-sm text-paper/90">{f.value}</dd>
                <p className="mt-0.5 text-[0.7rem] text-paper/40">
                  {f.source.publisher} · 核验于 {f.checkedAt}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center">
              <Image
                src="/img/seal-xiang.png"
                alt=""
                width={40}
                height={40}
                className="h-full w-full object-contain invert"
              />
            </span>
            <div>
              <p className="font-display text-base font-bold text-paper">{site.name}</p>
              <p className="font-latin text-[0.6rem] uppercase tracking-[0.2em] text-paper/45">
                {site.shortEn}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/60">
            {site.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {paymentMethods.map((m) => (
              <span
                key={m}
                className="rounded-xs border border-paper/20 px-2 py-1 text-[0.7rem] text-paper/60"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <h3 className="font-display text-sm font-bold text-paper">站内导航</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navigation.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-paper/60 transition-colors hover:text-noodle-soft">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/products"
                className="text-paper/60 transition-colors hover:text-noodle-soft"
              >
                全部商品
              </Link>
            </li>
            <li>
              <Link
                href="/search"
                className="text-paper/60 transition-colors hover:text-noodle-soft"
              >
                商品搜索
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                className="text-paper/60 transition-colors hover:text-noodle-soft"
              >
                购物车
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-display text-sm font-bold text-paper">配送与政策</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/60">
            <li>{shippingPolicy.hubei}</li>
            <li>{shippingPolicy.excluded}</li>
          </ul>
          <Link
            href="/faq"
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-noodle-soft hover:underline"
          >
            查看全部常见问题
            <Icon name="arrow-right" width={15} height={15} />
          </Link>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-display text-sm font-bold text-paper">联系我们</h3>
          <ul className="mt-4 space-y-3 text-sm text-paper/60">
            <li className="flex items-start gap-2.5">
              <Icon name="map-pin" width={16} height={16} className="mt-0.5 shrink-0 text-lacquer-bright" />
              <span>
                {site.origin.province} {site.origin.city} {site.origin.district}
                <br />
                {site.origin.address}
              </span>
            </li>
            {site.contact.phone ? (
              <li className="flex items-center gap-2.5">
                <Icon name="phone" width={16} height={16} className="shrink-0 text-lacquer-bright" />
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-paper">
                  {site.contact.phone}
                </a>
              </li>
            ) : null}
            <li className="flex items-center gap-2.5">
              <Icon name="message-circle" width={16} height={16} className="shrink-0 text-lacquer-bright" />
              <span>微信 {site.contact.wechat}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Icon name="clock" width={16} height={16} className="shrink-0 text-lacquer-bright" />
              <span>{site.contact.serviceHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/12">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-[0.72rem] text-paper/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.contact.company} · {site.name}（{site.shortEn}）
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>价格与规格以商品详情页为准</span>
          </p>
        </div>
      </div>

      {/* 常见问题速览：给搜索引擎与 AI 提供可直接摘取的问答对 */}
      <div className="border-t border-paper/12 bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-10">
          <h2 className="font-display text-sm font-bold text-paper">常见问题速览</h2>
          <dl className="mt-4 space-y-3">
            {faqs.slice(0, 6).map((f) => (
              <div key={f.question} className="text-sm">
                <dt className="text-paper/85">{f.question}</dt>
                <dd className="mt-0.5 text-paper/50">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </footer>
  );
}
