/**
 * 由 public/img/seal-xiang.png（品牌图形，黑色 + 透明背景）生成全站图标资源。
 * 全部保持透明底、不加任何背景色，直接使用原图：
 *   public/icon-192.png / -512.png  —— manifest / apple-touch
 *   src/app/icon.png                —— 512 图标，Next.js 自动输出 <link rel="icon">
 *   src/app/apple-icon.png          —— 180 图标
 *   src/app/favicon.ico             —— 16/32/48 三尺寸 ICO
 *
 * 用法：node scripts/make-icons.mjs
 */
import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "public/img/seal-xiang.png");

/** 原图按目标尺寸输出，保持透明底 */
async function markPng(size) {
  return sharp(SRC)
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
}

/** 由若干 PNG 帧拼出 ICO（Vista 起支持直接内嵌 PNG） */
function buildIco(frames) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(frames.length, 4);

  const dir = Buffer.alloc(16 * frames.length);
  let offset = 6 + dir.length;
  frames.forEach((f, i) => {
    const o = i * 16;
    dir[o] = f.size >= 256 ? 0 : f.size;
    dir[o + 1] = f.size >= 256 ? 0 : f.size;
    dir.writeUInt16LE(1, o + 4); // planes
    dir.writeUInt16LE(32, o + 6); // bit count
    dir.writeUInt32LE(f.data.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += f.data.length;
  });

  return Buffer.concat([header, dir, ...frames.map((f) => f.data)]);
}

for (const size of [192, 512]) {
  await writeFile(path.join(ROOT, `public/icon-${size}.png`), await markPng(size));
}
await writeFile(path.join(ROOT, "src/app/icon.png"), await markPng(512));
await writeFile(path.join(ROOT, "src/app/apple-icon.png"), await markPng(180));

const frames = [];
for (const size of [16, 32, 48]) {
  frames.push({ size, data: await markPng(size) });
}
await writeFile(path.join(ROOT, "src/app/favicon.ico"), buildIco(frames));

console.log("图标资源已生成（透明底原图）：icon-192/512、src/app/icon.png、apple-icon.png、favicon.ico");
