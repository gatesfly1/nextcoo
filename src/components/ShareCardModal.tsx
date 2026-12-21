"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ShareCardPreview, type ShareCardItem } from "@/components/ShareCard";
import { CARD_WIDTH, CARD_HEIGHT } from "@/components/shareCardCss";
import { Icon } from "@/components/Icon";
import { shippingPolicy, site } from "@/config/site";

const CARD_W = CARD_WIDTH;
const CARD_H = CARD_HEIGHT;
/** 导出倍率，2 倍分辨率保证文字清晰 */
const EXPORT_SCALE = 2;

type ShareCardModalProps = {
  open: boolean;
  onClose: () => void;
  items: ShareCardItem[];
  /** 客服微信昵称（二维码对应的账号名） */
  wechatName?: string;
};

/** 把图片转成 data URI，SVG 内联渲染时才能带上图片 */
async function toDataUri(url: string): Promise<string> {
  const res = await fetch(url);
  const blob = await res.blob();
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("图片读取失败"));
    reader.readAsDataURL(blob);
  });
}

/**
 * 把卡片 DOM 克隆进 SVG 的 foreignObject 再光栅化成 PNG。
 * 不依赖任何第三方库，离线可用；foreignObject 里不能引外部资源，所以图片要转成 data URI。
 */
async function exportCardAsPng(card: HTMLElement, filename: string) {
  const clone = card.cloneNode(true) as HTMLElement;
  clone.removeAttribute("id");

  const imgs = Array.from(clone.querySelectorAll("img"));
  for (const img of imgs) {
    const src = img.getAttribute("src");
    if (!src || src.startsWith("data:")) continue;
    img.setAttribute("src", await toDataUri(src));
  }

  // 小票高度随内容变化，按实际渲染高度出图
  const cardW = card.offsetWidth || CARD_W;
  const cardH = card.offsetHeight || CARD_H;

  const markup = new XMLSerializer().serializeToString(clone);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${cardW * EXPORT_SCALE}" height="${cardH * EXPORT_SCALE}" ` +
    `viewBox="0 0 ${cardW} ${cardH}">` +
    `<foreignObject x="0" y="0" width="${cardW}" height="${cardH}">${markup}</foreignObject>` +
    `</svg>`;

  // 必须用 data URL：blob URL 承载 foreignObject 时 Chrome 判定画布被污染，toBlob 会抛安全错误
  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("卡片渲染失败"));
      img.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = cardW * EXPORT_SCALE;
    canvas.height = cardH * EXPORT_SCALE;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("浏览器不支持导出");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const png = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!png) throw new Error("图片生成失败");

    const a = document.createElement("a");
    a.href = URL.createObjectURL(png);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  } finally {
    // data URL 无需释放
  }
}

export function ShareCardModal({
  open,
  onClose,
  items,
  wechatName = "盖茨飞",
}: ShareCardModalProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [orderNo, setOrderNo] = useState<string>("");
  const [createdAt, setCreatedAt] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [tip, setTip] = useState("");

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= shippingPolicy.freeShippingThreshold ? 0 : shippingPolicy.baseShippingFee;

  // 打开时向服务端要一个订单号，卡片上给客服对单用
  useEffect(() => {
    if (!open || !items.length) return;
    let alive = true;
    (async () => {
      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items }),
        });
        const data = await res.json();
        if (alive && data?.ok) {
          setOrderNo(data.data.orderNo);
          setCreatedAt(data.data.createdAt);
        }
      } catch {
        /* 取不到订单号不影响出卡 */
      }
    })();
    return () => {
      alive = false;
    };
  }, [open, items]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handleSave = useCallback(async () => {
    if (!cardRef.current || saving) return;
    setSaving(true);
    setTip("");
    try {
      await exportCardAsPng(
        cardRef.current,
        `襄味牛面-下单小票-${orderNo || Date.now()}.png`
      );
      setTip("图片已保存，可直接发给客服微信");
    } catch (e) {
      setTip(e instanceof Error ? e.message : "导出失败，请截图保存");
    } finally {
      setSaving(false);
    }
  }, [cardRef, orderNo, saving]);

  if (!open) return null;

  // 用 portal 挂到 body：main 有 z-10 层叠上下文，直接渲染会让弹窗被 sticky 页头盖住
  return createPortal(
    <div className="fixed inset-0 z-[100] flex flex-col bg-ink/70 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="flex items-center justify-between px-5 py-4 text-paper">
        <div>
          <p className="font-display text-base font-bold">你的下单小票</p>
          <p className="mt-1 text-[0.75rem] text-paper/70">
            不用填表单——把小票发给客服微信，按清单备货，确认地址与运费后再付款。
          </p>
        </div>
        <button
          onClick={onClose}
          className="grid h-9 w-9 place-items-center rounded-full border border-paper/30 transition-colors hover:bg-paper/10"
          aria-label="关闭"
        >
          <Icon name="x" width={16} height={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-8">
        <div className="mx-auto max-w-[420px]">
          <ShareCardPreview
            cardRef={cardRef}
            items={items}
            subtotal={subtotal}
            shipping={shipping}
            orderNo={orderNo}
            createdAt={createdAt}
            wechatName={wechatName}
            slogan={site.slogan}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 border-t border-paper/15 bg-ink/85 px-5 py-4">
        {tip && <span className="text-[0.8125rem] text-paper/80">{tip}</span>}
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn btn-primary px-6 py-3 disabled:opacity-60"
        >
          <Icon name="download" width={16} height={16} />
          {saving ? "生成中…" : "保存小票图片"}
        </button>
        <button onClick={onClose} className="btn btn-ghost border-paper/30 px-6 py-3 text-paper hover:bg-paper/10">
          继续挑选
        </button>
      </div>
    </div>,
    document.body
  );
}
