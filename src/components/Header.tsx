"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, site } from "@/config/site";
import { Icon } from "@/components/Icon";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/data/products";

export function Header() {
  const pathname = usePathname();
  const { count, subtotal, toggle } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 路由变化时收起移动端菜单（用 key 触发重挂载，避免在 effect 里 setState）
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    if (menuOpen) setMenuOpen(false);
  }

  return (
    <>
      {/* 顶部信息条 */}
      <div className="relative z-40 bg-ink text-paper/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-1.5 text-[0.7rem] tracking-wide">
          <p className="flex items-center gap-1.5">
            <Icon name="map-pin" width={13} height={13} />
            发货地 · {site.origin.city} {site.origin.district}
          </p>
          <p className="hidden items-center gap-1.5 md:flex">
            <Icon name="truck" width={13} height={13} />
            省内次日达 · 全国 48h 内发出
          </p>
          <a
            href={`https://weixin.qq.com/`}
            className="flex items-center gap-1.5 transition-colors hover:text-noodle-soft"
            rel="noopener noreferrer"
          >
            <Icon name="message-circle" width={13} height={13} />
            客服微信 {site.contact.wechat}
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? "border-ink-line bg-paper/92 backdrop-blur-md shadow-[0_8px_24px_-20px_rgba(25,20,16,0.7)]"
            : "border-transparent bg-paper"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-5 py-3.5">
          {/* Logo */}
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <span className="grid h-11 w-11 place-items-center">
              <Image
                src="/img/seal-xiang.png"
                alt=""
                width={44}
                height={44}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-base font-bold tracking-wide text-ink">
                {site.name}
              </span>
              <span className="block font-latin text-[0.62rem] uppercase tracking-[0.22em] text-ink-mute">
                {site.shortEn}
              </span>
            </span>
          </Link>

          {/* 桌面导航 */}
          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative px-3.5 py-2 text-sm transition-colors ${
                    active ? "text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-[2px] origin-left bg-lacquer transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* 购物车 */}
          <div className="ml-auto flex items-center gap-2 lg:ml-4">
            <Link
              href="/search"
              className="grid h-10 w-10 place-items-center rounded-sm border border-ink/25 transition-colors hover:border-ink hover:bg-ink hover:text-paper-card"
              aria-label="搜索商品"
            >
              <Icon name="search" width={17} height={17} />
            </Link>
            <button
              onClick={() => toggle(true)}
              className="group relative flex items-center gap-2 rounded-sm border border-ink/25 px-3 py-2 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-paper-card"
              aria-label={`打开购物车，当前 ${count} 件商品`}
            >
              <Icon name="shopping-cart" width={17} height={17} />
              <span className="hidden font-latin text-sm sm:inline">
                {count > 0 ? formatPrice(subtotal) : "购物车"}
              </span>
              {count > 0 && (
                <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-lacquer px-1 font-latin text-[0.7rem] text-paper-card">
                  {count}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-sm border border-ink/25 lg:hidden"
              aria-label="打开菜单"
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? "x" : "menu"} width={19} height={19} />
            </button>
          </div>
        </div>

        {/* 移动端菜单 */}
        {menuOpen && (
          <div className="border-t border-ink-line bg-paper-card lg:hidden">
            <nav className="mx-auto flex max-w-7xl flex-col px-5 py-3">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between border-b border-ink-line/60 py-3 text-sm last:border-0"
                >
                  {item.label}
                  <span className="font-latin text-[0.65rem] uppercase tracking-widest text-ink-mute">
                    {item.en}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
