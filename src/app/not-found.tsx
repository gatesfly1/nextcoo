import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-[2rem] font-bold">这碗面暂时没有</h1>
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">
        你要找的页面不存在，或者已经下架了。
        不如看看在售的碱面与辣子。
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/products" className="btn btn-primary">
          浏览全部商品
          <Icon name="arrow-right" width={16} height={16} />
        </Link>
        <Link href="/" className="btn btn-ghost">
          回到首页
        </Link>
      </div>
    </div>
  );
}
