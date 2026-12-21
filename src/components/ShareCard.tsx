"use client";

/* eslint-disable @next/next/no-img-element -- 卡片需整体克隆进 SVG foreignObject 导出，必须用原生 img */
import { useEffect, useRef, useState, type RefObject } from "react";
import { formatPrice } from "@/data/products";
import { site } from "@/config/site";
import { shareCardCss, CARD_WIDTH, CARD_HEIGHT } from "@/components/shareCardCss";

export type ShareCardItem = {
  name: string;
  variantLabel: string;
  /** 单价（元） */
  price: number;
  qty: number;
  /** 商品图（public 下的静态路径，导出图片时会被转成 data URI） */
  image?: string;
};

export type ShareCardProps = {
  items: ShareCardItem[];
  subtotal: number;
  shipping: number;
  /** 订单编号，由 /api/orders 生成 */
  orderNo?: string;
  /** 卡片生成时间 */
  createdAt?: string;
  /** 二维码图片 */
  qr?: string;
  /** 客服微信昵称 */
  wechatName?: string;
  /** 底部一句话 */
  slogan?: string;
};

/** 清单最多展示的行数，超出折叠为「另有 N 件」 */
const MAX_ROWS = 4;

function formatDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(
    d.getMinutes()
  )}`;
}

/**
 * 收银小票样式的下单凭证（竖版，9:16）
 *
 * 样式全部来自 shareCardCss 里的字面量 CSS，不依赖 Tailwind 与 CSS 变量，
 * 以便整块 DOM 克隆进 SVG foreignObject 后导出成 PNG 时保持一致。
 */
export function ShareCard({
  items,
  subtotal,
  shipping,
  orderNo,
  createdAt,
  qr = "/img/wechat-qr.png",
  wechatName = "客服微信",
  slogan = "襄阳手作碱面 · 牛油骨汤 · 代购全国送达",
}: ShareCardProps) {
  const shown = items.slice(0, MAX_ROWS);
  const rest = items.length - shown.length;
  const total = subtotal + shipping;
  const totalQty = items.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="sc-ticket" id="share-card-root">
      <style>{shareCardCss}</style>

      {/* 抬头 */}
      <div className="sc-head">
        <div className="sc-seal">
          <img src="/img/seal-xiang.png" alt="襄味牛面" />
        </div>
        <div className="sc-brand-name">襄味牛面</div>
        <div className="sc-brand-en sc-mono">XIANGWEI NOODLE</div>
        <div className="sc-head-sub">襄阳牛肉面代购 · 湖北襄阳产地直发</div>
      </div>

      <div className="sc-rule" />

      {/* 订单信息 */}
      <div className="sc-meta">
        <span className="sc-meta-k">订单编号</span>
        <span className="sc-meta-v sc-mono sc-meta-v-strong">{orderNo || "—"}</span>
      </div>
      <div className="sc-meta">
        <span className="sc-meta-k">下单时间</span>
        <span className="sc-meta-v sc-mono">{createdAt ? formatDate(createdAt) : "—"}</span>
      </div>
      <div className="sc-meta">
        <span className="sc-meta-k">配送范围</span>
        <span className="sc-meta-v">省内次日达 · 全国 48 小时发出</span>
      </div>

      <div className="sc-rule" />

      {/* 选购清单 */}
      <div className="sc-list-title">
        <span>选购清单</span>
        <span className="sc-mono">共 {totalQty} 件</span>
      </div>

      {shown.map((item, idx) => (
        <div className="sc-item" key={`${item.name}-${idx}`}>
          {item.image ? (
            <img className="sc-thumb" src={item.image} alt={item.name} />
          ) : (
            <div className="sc-thumb" />
          )}
          <div className="sc-item-body">
            <div className="sc-item-row">
              <span className="sc-item-name">{item.name}</span>
              <span className="sc-item-amt sc-mono">{formatPrice(item.price * item.qty)}</span>
            </div>
            <div className="sc-item-row sc-item-sub">
              <span>{item.variantLabel}</span>
              <span className="sc-mono">× {item.qty}</span>
              <span className="sc-mono">单价 {formatPrice(item.price)}</span>
            </div>
          </div>
        </div>
      ))}

      {rest > 0 && <div className="sc-more">…另有 {rest} 件商品，详见同页购物车清单</div>}

      <div className="sc-rule" />

      {/* 金额 */}
      <div className="sc-sum">
        <span className="sc-sum-k">商品小计</span>
        <span className="sc-mono">{formatPrice(subtotal)}</span>
      </div>
      <div className="sc-sum">
        <span className="sc-sum-k">运费</span>
        <span className="sc-mono">{shipping === 0 ? "免运费" : formatPrice(shipping)}</span>
      </div>
      <div className="sc-sum-total">
        <span className="k">合计</span>
        <span className="v sc-mono">{formatPrice(total)}</span>
      </div>

      {/* 二维码 */}
      <div className="sc-qr-block">
        <div className="sc-qr-box">
          <img src={qr} alt="客服微信二维码" />
        </div>
        <div className="sc-qr-title">
          扫<em>二维码</em>添加客服下单
        </div>
        <div className="sc-qr-line">客服微信：{wechatName}（襄阳发货 · 人工接单）</div>
        <div className="sc-qr-note">
          把这张小票发给客服，我们按清单备货；
          <br />
          客服确认收货地址、运费与发货时间后，再由你完成付款。
        </div>
      </div>

      {/* 底部 */}
      <div className="sc-foot">
        <div className="sc-rule" />
        <div className="sc-thanks">谢谢惠顾 · 欢迎再来</div>
        <div className="sc-foot-line">
          {slogan}
          <br />
          客服微信 {site.contact.wechat} · {site.contact.serviceHours}
        </div>
      </div>

      <div className="sc-stamp">
        襄阳
        <br />
        产地直发
      </div>
    </div>
  );
}

/**
 * 小票预览：设计稿固定宽度，这里按容器宽度整体等比缩放。
 * cardRef 用于导出 PNG 时拿到卡片节点。
 */
export function ShareCardPreview({
  cardRef,
  ...props
}: ShareCardProps & { cardRef?: RefObject<HTMLDivElement | null> }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  const [height, setHeight] = useState(CARD_HEIGHT);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      setScale(Math.min(1, el.clientWidth / CARD_WIDTH));
      const card = el.querySelector(".sc-ticket") as HTMLElement | null;
      if (card) setHeight(card.offsetHeight);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="w-full" style={{ height: height * scale }}>
      <div
        style={{
          width: CARD_WIDTH,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        <div ref={cardRef}>
          <ShareCard {...props} />
        </div>
      </div>
    </div>
  );
}
