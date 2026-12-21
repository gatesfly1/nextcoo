/**
 * 生成 public/og-image.png（1200×630）
 * 以 public/img/og-photo.webp 为底图，左侧留白区叠加标题排版与品牌图形
 * 用法：node scripts/generate-og.mjs
 */
import { existsSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const PHOTO = join(root, "public", "img", "og-photo.webp");
const MARK = join(root, "public", "img", "seal-xiang.png");

/** 标题排版层（叠在照片左侧留白上） */
const overlay = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="scrim" x0="0" y0="0" x2="1" y2="0">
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

  <text x="84" y="252" font-family="Songti SC, SimSun, serif" font-size="76" font-weight="700" fill="#191410">襄阳牛肉面</text>
  <text x="84" y="308" font-family="Songti SC, SimSun, serif" font-size="31" fill="#4a3f37">不用飞一趟襄阳，在家也煮得出</text>
  <text x="84" y="352" font-family="Songti SC, SimSun, serif" font-size="31" fill="#4a3f37">那碗<tspan fill="#b8321f" font-weight="700">牛油</tspan>碱面</text>

  <g transform="translate(84,404)">
    <rect x="0" y="0" width="188" height="40" rx="4" fill="none" stroke="#b8321f" stroke-opacity="0.55"/>
    <text x="94" y="21" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="18" fill="#b8321f" text-anchor="middle" dominant-baseline="central">产地直发 · 襄阳</text>

    <rect x="206" y="0" width="150" height="40" rx="4" fill="none" stroke="#191410" stroke-opacity="0.3"/>
    <text x="281" y="21" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="18" fill="#4a3f37" text-anchor="middle" dominant-baseline="central">省内次日达</text>

    <rect x="374" y="0" width="196" height="40" rx="4" fill="none" stroke="#191410" stroke-opacity="0.3"/>
    <text x="472" y="21" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="18" fill="#4a3f37" text-anchor="middle" dominant-baseline="central">全国 48 小时代发</text>
  </g>

  <text x="84" y="492" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="19" fill="#7d6f63">手工碱面 · 12 小时牛骨浓汤 · 4 小时慢熬牛油辣子</text>

  <rect x="84" y="530" width="620" height="1" fill="#191410" fill-opacity="0.15"/>
  <text x="84" y="562" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="17" fill="#7d6f63" letter-spacing="1.5">襄阳手作碱面 · 牛油骨汤 · 代购全国送达</text>
</svg>
`;

async function main() {
  const sharp = require("sharp");
  mkdirSync(join(root, "public"), { recursive: true });

  let base;
  if (existsSync(PHOTO)) {
    base = await sharp(PHOTO).resize(1200, 630, { fit: "cover" }).toBuffer();
  } else {
    // 没有实拍底图时退回纯色底
    base = await sharp({
      create: { width: 1200, height: 630, channels: 4, background: "#f4ece0" },
    })
      .png()
      .toBuffer();
  }

  const layers = [{ input: Buffer.from(overlay), top: 0, left: 0 }];

  // 品牌图形（透明底黑线稿）放在标题左侧，与页头/页脚同一素材
  if (existsSync(MARK)) {
    const mark = await sharp(MARK)
      .resize(58, 58, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    layers.push({ input: mark, top: 96, left: 92 });
  }

  const buf = await sharp(base).composite(layers).png({ compressionLevel: 9 }).toBuffer();

  writeFileSync(join(root, "public", "og-image.png"), buf);
  console.log(
    `OG image generated: public/og-image.png (${(buf.length / 1024).toFixed(1)}KB)${
      existsSync(PHOTO) ? " [实拍底图]" : " [纯色底图]"
    }${existsSync(MARK) ? " [品牌图形]" : ""}`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
