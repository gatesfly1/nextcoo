/** 小票宽度（收银小票竖版比例，基准 9:16） */
export const CARD_WIDTH = 420;
/** 小票高度（9:16 对应 747px），固定高度，商品少时底部留白 */
export const CARD_HEIGHT = 747;

/**
 * 收银小票样式的独立样式。
 *
 * 为什么不走 Tailwind：导出 PNG 时要把 DOM 克隆进 SVG 的 foreignObject，
 * 外部样式表不会跟着走，而 CSS 变量（var(--color-ink)）在 foreignObject 里也取不到值。
 * 所以这里全部写成字面量，随卡片一起被克隆，保证屏幕与导出的图片完全一致。
 */
export const shareCardCss = `
.sc-ticket {
  width: ${CARD_WIDTH}px;
  min-height: ${CARD_HEIGHT}px;
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
  padding: 18px 22px 16px;
  display: flex;
  flex-direction: column;
  background-color: #fdfcf8;
  background-image: linear-gradient(180deg, #ffffff 0%, #faf6ee 45%, #fdfcf8 100%);
  color: #1c1712;
  font-family: "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", sans-serif;
  font-size: 12px;
  line-height: 1.55;
}
.sc-mono {
  font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, "Courier New", monospace;
  font-feature-settings: "tnum" on;
}
.sc-serif { font-family: "Songti SC", "SimSun", "Source Han Serif SC", serif; }

/* 抬头 */
.sc-head { text-align: center; }
.sc-seal {
  width: 34px; height: 34px; margin: 0 auto 6px;
  display: flex; align-items: center; justify-content: center;
}
.sc-seal img { width: 100%; height: 100%; display: block; }
.sc-brand-name {
  font-family: "Songti SC", "SimSun", "Source Han Serif SC", serif;
  font-size: 22px; font-weight: 700; letter-spacing: 5px; text-indent: 5px; line-height: 1.2;
}
.sc-brand-en { margin-top: 3px; font-size: 9.5px; letter-spacing: 3px; color: #8a8078; }
.sc-head-sub { margin-top: 5px; font-size: 10.5px; color: #6b6158; }

/* 分隔线 */
.sc-rule { margin: 9px 0; border-top: 1px dashed #b9ada0; }

/* 订单信息 */
.sc-meta {
  display: flex; justify-content: space-between; align-items: baseline; gap: 12px;
  font-size: 11px; padding: 1px 0;
}
.sc-meta-k { color: #6b6158; }
.sc-meta-v { color: #1c1712; text-align: right; }
.sc-meta-v-strong { font-weight: 600; }

/* 清单 */
.sc-list-title {
  display: flex; justify-content: space-between; align-items: baseline;
  font-size: 11px; letter-spacing: 2px; color: #6b6158;
}
.sc-item { display: flex; gap: 9px; padding: 6px 0; border-bottom: 1px dotted #ddd3c6; }
.sc-item:last-of-type { border-bottom: none; }
.sc-thumb {
  width: 32px; height: 32px; flex: none; border-radius: 3px;
  border: 1px solid #e2d8ca; object-fit: cover; background: #f4ece0;
}
.sc-item-body { flex: 1; min-width: 0; }
.sc-item-row { display: flex; align-items: baseline; gap: 8px; }
.sc-item-name { font-size: 12.5px; font-weight: 600; line-height: 1.3; }
.sc-item-amt { margin-left: auto; font-size: 12.5px; white-space: nowrap; }
.sc-item-sub { margin-top: 1px; font-size: 10px; color: #8a8078; }
.sc-more { padding: 6px 0 2px; font-size: 10.5px; color: #8a8078; text-align: center; }

/* 金额 */
.sc-sum { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; padding: 2px 0; }
.sc-sum-k { color: #6b6158; }
.sc-sum-total {
  margin-top: 4px; padding-top: 6px; border-top: 1px solid #b9ada0;
  display: flex; justify-content: space-between; align-items: baseline;
}
.sc-sum-total .k { font-size: 13px; font-weight: 700; letter-spacing: 2px; }
.sc-sum-total .v { font-size: 20px; font-weight: 700; color: #b8321f; }

/* 二维码 */
.sc-qr-block { margin-top: 10px; text-align: center; }
.sc-qr-box {
  width: 104px; height: 104px; margin: 0 auto; padding: 6px;
  background: #ffffff; border: 1px solid #ddd3c6; border-radius: 3px;
}
.sc-qr-box img { width: 100%; height: 100%; display: block; }
.sc-qr-title { margin-top: 8px; font-size: 12.5px; font-weight: 700; }
.sc-qr-title em { font-style: normal; color: #b8321f; }
.sc-qr-line { margin-top: 3px; font-size: 10.5px; color: #6b6158; }
.sc-qr-note { margin-top: 4px; font-size: 9.5px; color: #8a8078; line-height: 1.6; }

/* 底部 */
.sc-foot { margin-top: auto; padding-top: 10px; text-align: center; }
.sc-thanks { font-family: "Songti SC", "SimSun", serif; font-size: 13px; font-weight: 700; letter-spacing: 2px; }
.sc-foot-line { margin-top: 4px; font-size: 9.5px; color: #8a8078; line-height: 1.7; }

.sc-stamp {
  position: absolute; top: 16px; right: 16px;
  width: 70px; height: 70px; border: 2px solid rgba(184, 50, 31, 0.4);
  border-radius: 3px; color: rgba(184, 50, 31, 0.58);
  display: flex; align-items: center; justify-content: center;
  font-family: "Songti SC", "SimSun", serif; font-size: 13px; font-weight: 700;
  letter-spacing: 1px; line-height: 1.35; text-align: center;
  transform: rotate(-9deg);
}
`;
