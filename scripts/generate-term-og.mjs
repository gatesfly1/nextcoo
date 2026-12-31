/**
 * 生成词条 OG 图（public/og/wiki/{slug}.png，1200×630）
 *
 * 以 public/img/og-photo.webp 为底图，左侧留白区叠加词条标题、类型与定义摘要，
 * 视觉语言与 scripts/generate-og.mjs 生成的站点 OG 图保持一致。
 *
 * 用法：npm run og:terms
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createLoader } from "./lib/load-ts.mjs";

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const PHOTO = join(root, "public", "img", "og-photo.webp");
const MARK = join(root, "public", "img", "seal-xiang.png");
const OUT_DIR = join(root, "public", "og", "wiki");

const loadTs = createLoader({ root, aliases: { "@/": "src" } });
const { terms } = loadTs(join(root, "src", "content", "terms", "index.ts"));

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** 中文字宽按 1 个字宽估算，逐级缩小字号直到放得下 */
function fitSize(text, maxWidth, size, min = 26) {
  let s = size;
  while (s > min && [...text].length * s > maxWidth) s -= 2;
  return s;
}

/** 按每行字数切分中文摘要，超出行数时末行以省略号收尾 */
function wrap(text, perLine, maxLines) {
  const chars = [...text];
  const lines = [];
  while (lines.length < maxLines && chars.length > 0) {
    lines.push(chars.splice(0, perLine).join(""));
  }
  if (chars.length > 0) {
    lines[maxLines - 1] = [...lines[maxLines - 1]].slice(0, perLine - 1).join("") + "…";
  }
  return lines;
}

const TITLE_MAX_WIDTH = 580;
const SUMMARY_MAX_WIDTH = 580;
const SUMMARY_SIZE = 22;
const SUMMARY_LINES = 3;

function overlayFor(term) {
  const titleSize = fitSize(term.title, TITLE_MAX_WIDTH, 58);
  const summary = wrap(term.summary, Math.floor(SUMMARY_MAX_WIDTH / SUMMARY_SIZE), SUMMARY_LINES);

  const summaryText = summary
    .map((line, i) => `<text x="84" y="${334 + i * 32}" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="${SUMMARY_SIZE}" fill="#4a3f37">${esc(line)}</text>`)
    .join("\n    ");

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="scrim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f4ece0" stop-opacity="0.96"/>
      <stop offset="42%" stop-color="#f4ece0" stop-opacity="0.82"/>
      <stop offset="62%" stop-color="#f4ece0" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#f4ece0" stop-opacity="0"/>
    </linearGradient>
    <pattern id="grain" width="4" height="4" patternUnits="userSpaceOnUse">
      <rect x="0" y="0" width="1" height="4" fill="#191410" fill-opacity="0.03"/>
      <rect x="0" y="0" width="4" height="1" fill="#191410" fill-opacity="0.02"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="url(#scrim)"/>
  <rect width="1200" height="630" fill="url(#grain)"/>

  <g transform="translate(84,96)">
    <text x="92" y="28" font-family="Songti SC, SimSun, serif" font-size="29" font-weight="700" fill="#191410">襄味牛面</text>
    <text x="92" y="57" font-family="Georgia, serif" font-size="14" letter-spacing="4.5" fill="#7d6f63">XIANGWEI NOODLE</text>
  </g>

  <g transform="translate(84,186)">
    <rect x="0" y="0" width="96" height="34" rx="4" fill="none" stroke="#b8321f" stroke-opacity="0.55"/>
    <text x="48" y="18" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="17" fill="#b8321f" text-anchor="middle" dominant-baseline="central">${esc(term.type)}</text>
    <text x="116" y="18" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="18" fill="#7d6f63" dominant-baseline="central">牛肉面百科词条</text>
  </g>

  <text x="84" y="288" font-family="Songti SC, SimSun, serif" font-size="${titleSize}" font-weight="700" fill="#191410">${esc(term.title)}</text>

  ${summaryText}

  <rect x="84" y="446" width="620" height="1" fill="#191410" fill-opacity="0.15"/>
  <text x="84" y="480" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="19" fill="#7d6f63">每条词条标注来源与核验日期，可直接引用与核对</text>
  <text x="84" y="520" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="17" fill="#7d6f63" letter-spacing="1.5">襄阳手作碱面 · 牛油骨汤 · 代购全国送达</text>
</svg>
`;
}

async function main() {
  const sharp = require("sharp");
  mkdirSync(OUT_DIR, { recursive: true });

  let base;
  if (existsSync(PHOTO)) {
    base = await sharp(PHOTO).resize(1200, 630, { fit: "cover" }).toBuffer();
  } else {
    base = await sharp({
      create: { width: 1200, height: 630, channels: 4, background: "#f4ece0" },
    })
      .png()
      .toBuffer();
  }

  const mark = existsSync(MARK)
    ? await sharp(MARK)
        .resize(58, 58, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toBuffer()
    : null;

  for (const term of terms) {
    const layers = [{ input: Buffer.from(overlayFor(term)), top: 0, left: 0 }];
    if (mark) layers.push({ input: mark, top: 96, left: 92 });

    const buf = await sharp(base)
      .composite(layers)
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
    writeFileSync(join(OUT_DIR, `${term.slug}.jpg`), buf);
    console.log(`  ${term.slug}.jpg  ${(buf.length / 1024).toFixed(1)}KB  ${term.title}`);
  }

  console.log(`词条 OG 图已生成：public/og/wiki/（${terms.length} 张）`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
