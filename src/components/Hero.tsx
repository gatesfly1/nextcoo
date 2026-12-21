import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site";
import { Icon } from "@/components/Icon";

export function Hero() {

  return (
    <section className="relative isolate overflow-hidden border-b border-ink-line">
      {/* 整幅实拍背景 */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/img/hero-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right"
          priority
        />
        {/* 左侧渐隐，保证文案可读并与页面纸色衔接 */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, #f4ece0 0%, #f4ece0 24%, rgba(244,236,224,0.84) 40%, rgba(244,236,224,0.28) 60%, rgba(244,236,224,0) 80%)",
          }}
        />
        {/* 底部收边，融入下一页的纸色 */}
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background: "linear-gradient(to bottom, rgba(244,236,224,0), #f4ece0 92%)",
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-[30rem] max-w-7xl items-center px-5 py-20 lg:min-h-[38rem] lg:py-28">
        {/* 左：文案 */}
        <div className="max-w-2xl">
          <div className="animate-rise flex flex-wrap items-center gap-3">
            <span className="tag border-lacquer/40 bg-lacquer/10 text-lacquer">
              <Icon name="map-pin" width={12} height={12} />
              产地直发 · {site.origin.city}
            </span>
            <span className="tag border-ink/20 text-ink-mute">SC 食品生产许可</span>
            <span className="tag border-ink/20 text-ink-mute">全国常温代发</span>
          </div>

          <h1
            className="animate-rise mt-6 text-[2.6rem] font-bold leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-[4.35rem]"
            style={{ animationDelay: "80ms" }}
          >
            襄阳牛肉面
            <span className="mt-2 block text-[1.45rem] font-normal text-ink-soft sm:text-[2rem] lg:text-[2.3rem]">
              不用飞一趟襄阳，
              <br className="hidden sm:block" />
              在家也能煮出那碗<span className="relative mx-1 inline-block font-bold text-lacquer">
                牛油
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  height="8"
                  viewBox="0 0 100 8"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 5.5 C 18 1.5, 38 7, 56 3.5 S 88 1, 99 4"
                    stroke="#b8321f"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              碱面
            </span>
          </h1>

          <p
            className="animate-rise mt-7 max-w-xl text-[1.0625rem] leading-[1.9] text-ink-soft"
            style={{ animationDelay: "160ms" }}
          >
            手压制碱面、十二小时牛骨浓汤、四小时慢熬牛油辣子——三样襄阳招牌，我们原样代购到你家。
            <span className="text-ink">湖北省内次日达，全国 48 小时内发出。</span>
          </p>

          <div
            className="animate-rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <Link href="/products" className="btn btn-primary px-6 py-3">
              选购全部商品
              <Icon name="arrow-right" width={17} height={17} />
            </Link>
            <Link href="/process" className="btn btn-ghost px-6 py-3">
              <Icon name="file" width={16} height={16} />
              代购流程说明
            </Link>
          </div>

          {/* 关键数字 */}
          <dl className="animate-rise mt-12 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-md border border-ink-line bg-ink-line"
            style={{ animationDelay: "320ms" }}
          >
            {[
              { k: "8", u: "款", l: "在售商品" },
              { k: "24", u: "h", l: "省内最快送达" },
              { k: "4.9", u: "分", l: "平均用户评分" },
            ].map((s) => (
              <div key={s.l} className="bg-paper-card px-4 py-5 text-center">
                <dt className="sr-only">{s.l}</dt>
                <dd>
                  <span className="font-latin text-[2rem] leading-none text-lacquer">{s.k}</span>
                  <span className="ml-0.5 text-xs text-ink-mute">{s.u}</span>
                  <span className="mt-1.5 block text-[0.72rem] text-ink-mute">{s.l}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
