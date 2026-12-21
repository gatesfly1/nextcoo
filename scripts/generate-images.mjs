/**
 * 生成站点图片素材（MiniMax 图像生成接口 image-01）
 *
 * 用法：
 *   node scripts/generate-images.mjs              # 生成清单里全部素材（已存在的跳过）
 *   node scripts/generate-images.mjs --force      # 强制重新生成
 *   node scripts/generate-images.mjs products     # 只生成某一组（products / og）
 *
 * 产物：
 *   public/img/products/<slug>.webp   商品图（1024×1024）
 *   public/img/og-photo.webp          Hero 主视觉 + OG 图底图（1200×630）
 *
 * 密钥取自项目根 .env.local 的 MINIMAX_API_KEY（环境变量优先）。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");
const OUT_DIR = path.join(ROOT, "public", "img");
const ENDPOINT = "https://api.minimax.cn/v1/image_generation";
const MODEL = "image-01";

/* ---------- 读取密钥 ---------- */
function loadEnv() {
  const file = path.join(ROOT, ".env.local");
  if (fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
      const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
      if (m && !(m[1] in process.env)) {
        process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
      }
    }
  }
}
loadEnv();

const API_KEY = process.env.MINIMAX_API_KEY;
if (!API_KEY) {
  console.error("缺少 MINIMAX_API_KEY，请在 .env.local 中配置。");
  process.exit(1);
}

/* ---------- 提示词 ---------- */
// 全局风格锚点：与站点视觉系统（宣纸底 / 墨黑 / 朱红漆器 / 暖金骨汤）一致
const STYLE = [
  "bright airy editorial food photography, authentic Chinese cuisine",
  "soft diffused daylight from a large window, gentle soft shadows, high key exposure",
  "light warm palette of cream paper beige, off-white linen, ink black accents, lacquer red highlights, golden broth",
  "light oak table with pale linen cloth, minimal uncluttered props",
  "shallow depth of field, 50mm lens, crisp realistic texture detail",
  "clean bright background, airy negative space",
  "no text, no watermark, no logo, no packaging label",
].join(", ");

const products = [
  {
    slug: "xiangyang-alkaline-noodle-1kg",
    prompt: "Product photo of a bundle of hand-pressed Chinese alkaline wheat noodles, pale golden yellow strands, loosely coiled on a round bamboo sieve dusted with flour, bright cream paper backdrop, soft daylight",
  },
  {
    slug: "beef-tallow-chili-sauce-200g",
    prompt: "Product photo of a clear glass jar filled with deep crimson chili oil, glossy red surface with visible chili flakes and sesame seeds, a wooden spoon lifting the oily sauce beside it, bright cream paper backdrop, soft daylight",
  },
  {
    slug: "beef-brine-sauce-300g",
    prompt: "Product photo of sliced Chinese braised beef shank, thin slices showing dense soy-braised grain and translucent tendon marbling, arranged on a pale ceramic plate, glossy sauce sheen, bright cream paper backdrop, soft daylight",
  },
  {
    slug: "beef-bone-broth-concentrate-2bags",
    prompt: "Product photo of a white ceramic bowl filled with thick milky-white beef bone broth with a layer of golden rendered beef fat melting on top, two plain silver foil pouches standing behind it, bright cream paper backdrop, soft daylight",
  },
  {
    slug: "xiangyang-breakfast-combo",
    prompt: "Flat lay of a Chinese noodle breakfast set: a paper packet of dry noodles, a small jar of red chili oil, a bowl of milky beef broth and a plate of sliced braised beef arranged neatly on pale linen, overhead view, bright cream paper backdrop, soft daylight",
  },
  {
    slug: "xiangyang-city-gift-box",
    prompt: "Elegant Chinese gift box with gold embossed lid, slightly open revealing dried noodles, a small amber glass wine bottle and a jar of pickled mustard greens inside, tied with a deep red silk ribbon, bright cream paper backdrop, soft daylight",
  },
  {
    slug: "xiangyang-fresh-cooked-noodle",
    prompt: "A steaming bowl of freshly cooked Chinese alkaline beef noodles in rich golden beef-tallow broth, topped with braised beef slices, a spoonful of vivid red chili oil and chopped scallions, visible steam rising, served in a white ceramic bowl on light oak, bright cream paper backdrop, soft daylight",
  },
  {
    slug: "xiangyang-beef-offal-soup-pack",
    prompt: "Bowl of Chinese beef offal soup, milky bone broth filled with beige strips of beef tripe, tendon and intestine, sprinkled with chopped scallions and red chili flakes, visible steam, white ceramic bowl on light oak, bright cream paper backdrop, soft daylight",
  },
];

const groups = {
  products: products.map((p) => ({
    key: p.slug,
    file: path.join(OUT_DIR, "products", `${p.slug}.webp`),
    aspect: "1:1",
    width: 1024,
    height: 1024,
    prompt: `${p.prompt}, ${STYLE}`,
  })),
  // Hero 主视觉与 OG 底图共用这一张宽幅实拍
  og: [
    {
      key: "og-photo",
      file: path.join(OUT_DIR, "og-photo.webp"),
      aspect: "16:9",
      width: 1200,
      height: 630,
      position: "right",
      prompt: `Wide photo of a steaming bowl of Chinese beef noodles placed on the right third of the frame, golden broth, red chili oil and braised beef visible, light oak table, the left side of the frame is empty pale cream paper surface with soft shadow, ${STYLE}`,
    },
  ],
  // Hero 整幅背景（无文字，1920×1080 高清版）
  hero: [
    {
      key: "hero-bg",
      file: path.join(OUT_DIR, "hero-bg.webp"),
      aspect: "16:9",
      width: 1920,
      height: 1080,
      position: "right",
      prompt: `Wide photo of a steaming bowl of Chinese beef noodles placed on the right third of the frame, golden broth, red chili oil and braised beef visible, light oak table, the left half of the frame is empty pale cream paper surface with soft shadow and airy negative space, ${STYLE}`,
    },
  ],
};

/* ---------- 调用接口 ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function generate(task) {
  const body = {
    model: MODEL,
    prompt: task.prompt,
    aspect_ratio: task.aspect,
    response_format: "url",
    n: 1,
    prompt_optimizer: true,
  };

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + API_KEY },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  const code = json?.base_resp?.status_code;
  if (!res.ok || code !== 0) {
    throw new Error(
      `HTTP ${res.status} status_code=${code} ${json?.base_resp?.status_msg || ""}`
    );
  }
  const url = json?.data?.image_urls?.[0];
  if (!url) throw new Error("返回里没有 data.image_urls");

  const imgRes = await fetch(url);
  if (!imgRes.ok) throw new Error("下载图片失败 HTTP " + imgRes.status);
  const buf = Buffer.from(await imgRes.arrayBuffer());

  fs.mkdirSync(path.dirname(task.file), { recursive: true });
  await sharp(buf)
    .resize(task.width, task.height, { fit: "cover", position: task.position || "attention" })
    .webp({ quality: 84 })
    .toFile(task.file);

  return fs.statSync(task.file).size;
}

/* ---------- 主流程 ---------- */
const args = process.argv.slice(2);
const force = args.includes("--force");
const picked = args.filter((a) => !a.startsWith("--"));
const tasks = picked.length
  ? picked.flatMap((g) => groups[g] || [])
  : Object.values(groups).flat();

if (!tasks.length) {
  console.error("没有匹配的素材组，可用：products / hero / og");
  process.exit(1);
}

let done = 0;
let skipped = 0;
let failed = 0;

for (const task of tasks) {
  const rel = path.relative(ROOT, task.file).replace(/\\/g, "/");
  if (!force && fs.existsSync(task.file)) {
    console.log(`跳过 ${rel}（已存在）`);
    skipped++;
    continue;
  }
  try {
    const size = await generate(task);
    console.log(`完成 ${rel}  ${(size / 1024).toFixed(1)}KB`);
    done++;
  } catch (e) {
    console.error(`失败 ${rel}：${e.message}`);
    failed++;
  }
  await sleep(400);
}

console.log(`\n完成 ${done} 张，跳过 ${skipped} 张，失败 ${failed} 张`);
if (failed) process.exit(2);
