/**
 * 事实一致性校验
 * 用法：node scripts/check-facts.mjs
 *
 * 校验项：
 *  1. 每条事实的 sourceId 存在于来源库，checkedAt 是合法日期且不晚于今天
 *  2. 来源库中的 url：外链必须是 http(s) 绝对地址；站内路径必须对应真实路由
 *  3. 商品数据（净含量/保质期/储存/产地/厂商/许可证/起售量/冲煮参数）与事实层一致
 *  4. 站点配置（客服/主体/地址/配送与售后政策）来自事实层且与事实层一致
 *  5. 全站受管控数值不得出现事实层之外的写法
 *  6. 不得出现无来源的评分数据（aggregateRating / rating）
 *  7. README 商品表与商品数据一致
 *  8. 词条库一致性（slug/ID 唯一、来源与事实引用有效、相关词条指向存在）
 *  9. 机器可读入口文件必须齐全
 *
 * AI 引用监测的校验与报告在 scripts/check-citation.mjs（本地运行，数据不在仓库内）。
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { createLoader } from "./lib/load-ts.mjs";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");

const loadTs = createLoader({ root: ROOT, aliases: { "@/": "src" } });

/* ------------------------------------------------------------------ *
 * 工具
 * ------------------------------------------------------------------ */
const errors = [];
const warnings = [];

const error = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isValidDate(value) {
  if (!DATE_RE.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

function collectFiles(dir, exts) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next") continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...collectFiles(full, exts));
    else if (exts.some((e) => name.endsWith(e))) out.push(full);
  }
  return out;
}

const rel = (p) => p.replace(ROOT + "\\", "").replace(ROOT + "/", "");

/** 判断站内路径是否对应真实路由 */
function routeExists(pathname) {
  if (pathname === "/") return existsSync(join(SRC, "app", "page.tsx"));
  const segs = pathname.split("/").filter(Boolean);
  let dir = join(SRC, "app");
  for (let i = 0; i < segs.length; i++) {
    const seg = segs[i];
    const last = i === segs.length - 1;
    if (last) {
      if (existsSync(join(dir, seg, "page.tsx"))) return true;
      if (existsSync(join(dir, `${seg}.tsx`))) return true;
      const dynamic = readdirSync(dir).find((f) => f.startsWith("[") && f.endsWith("]"));
      if (dynamic) return existsSync(join(dir, dynamic, "page.tsx"));
      return false;
    }
    dir = join(dir, seg);
    if (!existsSync(dir)) return false;
  }
  return false;
}

/* ------------------------------------------------------------------ *
 * 载入事实层与业务数据
 * ------------------------------------------------------------------ */
const { facts, minOrderQuantity, factEntries } = loadTs(join(SRC, "content", "facts.ts"));
const { sources } = loadTs(join(SRC, "content", "sources.ts"));
const { products } = loadTs(join(SRC, "data", "products.ts"));
const { site, shippingPolicy, afterSalesPolicy } = loadTs(join(SRC, "config", "site.ts"));

/* ------------------------------------------------------------------ *
 * 1. 事实自身合法性
 * ------------------------------------------------------------------ */
const today = new Date().toISOString().slice(0, 10);

for (const [id, f] of Object.entries(facts)) {
  if (!(f.sourceId in sources)) {
    error(`事实 ${id} 的 sourceId "${f.sourceId}" 不在来源库中`);
  }
  if (!f.label || !f.value) {
    error(`事实 ${id} 缺少 label 或 value`);
  }
  if (!isValidDate(f.checkedAt)) {
    error(`事实 ${id} 的 checkedAt "${f.checkedAt}" 不是合法日期（YYYY-MM-DD）`);
  } else if (f.checkedAt > today) {
    error(`事实 ${id} 的 checkedAt ${f.checkedAt} 晚于今天`);
  }
}

/* ------------------------------------------------------------------ *
 * 2. 来源库合法性
 * ------------------------------------------------------------------ */
for (const [id, s] of Object.entries(sources)) {
  if (!isValidDate(s.retrievedAt)) {
    error(`来源 ${id} 的 retrievedAt "${s.retrievedAt}" 不是合法日期（YYYY-MM-DD）`);
  }
  if (!s.publisher || !s.title || !s.type) {
    error(`来源 ${id} 缺少 title / type / publisher`);
  }
  if (s.url) {
    if (s.url.startsWith("/")) {
      if (!routeExists(s.url)) {
        error(`来源 ${id} 的站内地址 "${s.url}" 没有对应的页面路由`);
      }
    } else if (!/^https?:\/\/[^\s]+$/.test(s.url)) {
      error(`来源 ${id} 的外链 "${s.url}" 不是合法的 http(s) 绝对地址`);
    }
  } else {
    warn(`来源 ${id}（${s.title}）暂无可查验链接，建议补一个真实地址或写明查验方式`);
  }
}

/* ------------------------------------------------------------------ *
 * 3. 来源不得为孤儿：每个来源都应被事实层或业务数据引用
 * ------------------------------------------------------------------ */
const srcText = collectFiles(SRC, [".ts", ".tsx"])
  .map((f) => readFileSync(f, "utf8"))
  .join("\n");

for (const id of Object.keys(sources)) {
  if (!srcText.includes(`"${id}"`)) {
    error(`来源 ${id} 没有被任何事实或业务数据引用，属于孤儿来源`);
  }
}

/* ------------------------------------------------------------------ *
 * 4. 商品数据与事实层一致
 * ------------------------------------------------------------------ */
for (const p of products) {
  const expect = {
    netContent: facts.netContent.value,
    shelfLife: facts.shelfLife.value,
    storage: facts.storage.value,
    origin: facts.origin.value,
  };
  for (const [k, v] of Object.entries(expect)) {
    if (p[k] !== v) {
      error(`商品 ${p.name} 的 ${k} 为「${p[k]}」，与事实层「${v}」不一致`);
    }
  }
  if (p.minOrderQuantity !== minOrderQuantity) {
    error(`商品 ${p.name} 的起售量为 ${p.minOrderQuantity}，与事实层 ${minOrderQuantity} 不一致`);
  }
  const spec = (label) => p.specs.find((s) => s.label === label)?.value;
  if (spec("生产许可证编号") !== facts.scLicense.value) {
    error(`商品 ${p.name} 的生产许可证编号与事实层不一致`);
  }
  if (spec("产地") !== facts.origin.value) {
    error(`商品 ${p.name} 的产地与事实层不一致`);
  }
  if (spec("生产厂商") !== facts.manufacturer.value) {
    error(`商品 ${p.name} 的生产厂商与事实层不一致`);
  }
  for (const v of p.variants) {
    if (v.netContent !== facts.netContent.value) {
      error(`商品 ${p.name} 规格「${v.label}」的净含量与事实层不一致`);
    }
  }
  const howTo = p.howTo.join("\n");
  if (!howTo.includes(facts.cookMinutes.value)) {
    error(`商品 ${p.name} 的食用方法未引用事实层的煮面时长 ${facts.cookMinutes.value}`);
  }
  if (!howTo.includes(facts.cookWater.value)) {
    error(`商品 ${p.name} 的食用方法未引用事实层的用水量 ${facts.cookWater.value}`);
  }
  if ("rating" in p) {
    error(`商品 ${p.name} 仍带有 rating 字段：无来源的评分不得出现在商品数据中`);
  }
}

/* ------------------------------------------------------------------ *
 * 4. 站点配置与事实层一致
 * ------------------------------------------------------------------ */
const siteExpect = [
  ["site.contact.serviceHours", site.contact.serviceHours, facts.serviceHours.value],
  ["site.contact.company", site.contact.company, facts.company.value],
  ["site.contact.creditCode", site.contact.creditCode, facts.creditCode.value],
  ["site.contact.wechat", site.contact.wechat, facts.wechatId.value],
  ["site.contact.wechatNickname", site.contact.wechatNickname, facts.wechatNickname.value],
  ["site.origin.address", site.origin.address, facts.originAddress.value],
  ["shippingPolicy.hubei", shippingPolicy.hubei, facts.hubeiShipping.value],
  ["shippingPolicy.national", shippingPolicy.national, facts.nationalShipping.value],
  ["shippingPolicy.coldChain", shippingPolicy.coldChain, facts.coldChain.value],
  ["shippingPolicy.excluded", shippingPolicy.excluded, facts.excludedRegions.value],
  ["afterSalesPolicy.damage", afterSalesPolicy.damage, facts.damagePolicy.value],
  ["afterSalesPolicy.invoice", afterSalesPolicy.invoice, facts.invoicePolicy.value],
];
for (const [name, actual, expected] of siteExpect) {
  if (actual !== expected) {
    error(`${name} 与事实层不一致：「${actual}」≠「${expected}」`);
  }
}

/* ------------------------------------------------------------------ *
 * 5. 全站受管控数值不得越界
 * ------------------------------------------------------------------ */
const controlled = [
  {
    name: "克重",
    pattern: /(\d+(?:\.\d+)?)\s*克/g,
    allowed: ["192", "120", "72"],
    skip: /千焦|营养成分|蛋白质|脂肪|碳水化合物|钠/,
  },
  { name: "保质期", pattern: /保质(?:期)?[^。；\n]{0,8}?(\d+)\s*个月/g, allowed: ["12"] },
  { name: "煮面时长", pattern: /煮\s*(\d+\s*[-–~至]\s*\d+)\s*分钟/g, allowed: ["6-8"] },
  { name: "用水量", pattern: /(\d+)\s*ml/g, allowed: ["450"] },
  { name: "许可证编号", pattern: /(SC\d+)/g, allowed: [facts.scLicense.value] },
  { name: "开票时效", pattern: /(\d+)\s*个工作日/g, allowed: ["3"] },
  { name: "售后时限", pattern: /(\d+)\s*小时内(?:拍照|反馈|响应)/g, allowed: ["24"] },
  { name: "起售量", pattern: /(\d+)\s*盒起售/g, allowed: [String(minOrderQuantity)] },
];

const scanFiles = [
  ...collectFiles(SRC, [".ts", ".tsx"]),
  ...collectFiles(ROOT, [".md"]).filter((f) => !f.includes("node_modules") && !f.includes(".next")),
];

for (const file of scanFiles) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const rule of controlled) {
      if (rule.skip && rule.skip.test(line)) continue;
      rule.pattern.lastIndex = 0;
      let m;
      while ((m = rule.pattern.exec(line)) !== null) {
        const value = m[1].replace(/\s+/g, "");
        if (!rule.allowed.includes(value)) {
          error(
            `${rel(file)}:${idx + 1} 出现受管控数值「${value}」（${rule.name}），允许值仅限 ${rule.allowed.join(" / ")}`
          );
        }
      }
    }
  });
}

/* ------------------------------------------------------------------ *
 * 6. 不得出现无来源的评分数据
 * ------------------------------------------------------------------ */
for (const file of collectFiles(SRC, [".ts", ".tsx"])) {
  const text = readFileSync(file, "utf8");
  for (const token of ["aggregateRating", "ratingValue", "reviewCount"]) {
    if (text.includes(token)) {
      error(`${rel(file)} 出现 ${token}：无来源的评分数据不得进入结构化数据或商品模型`);
    }
  }
}

/* ------------------------------------------------------------------ *
 * 7. README 商品表与商品数据一致
 * ------------------------------------------------------------------ */
const readmePath = join(ROOT, "README.md");
if (existsSync(readmePath)) {
  const readme = readFileSync(readmePath, "utf8");
  const rowRe = /\|\s*\[([^\]]+)\]\([^)]+\)\s*\|\s*([^|]+?)\s*\|\s*¥(\d+)\s*\/\s*盒\s*\|\s*(\d+)\s*盒\s*\|/g;
  let m;
  let matched = 0;
  while ((m = rowRe.exec(readme)) !== null) {
    matched++;
    const [, name, spec, price, minQty] = m;
    const p = products.find((x) => x.name === name);
    if (!p) {
      error(`README 中的「${name}」在商品数据中不存在`);
      continue;
    }
    if (Number(price) !== p.price) {
      error(`README 中 ${name} 的价格 ¥${price} 与商品数据 ¥${p.price} 不一致`);
    }
    if (Number(minQty) !== p.minOrderQuantity) {
      error(`README 中 ${name} 的起售量 ${minQty} 盒与商品数据 ${p.minOrderQuantity} 盒不一致`);
    }
    if (!spec.includes(facts.boxNetWeight.value)) {
      error(`README 中 ${name} 的规格「${spec}」未包含事实层的单盒净重 ${facts.boxNetWeight.value}`);
    }
  }
  if (matched === 0) {
    warn("README 中未匹配到商品表格行，商品价格一致性未校验");
  }
}

/* ------------------------------------------------------------------ *
 * 8. 词条库一致性
 * ------------------------------------------------------------------ */
const { terms, getTerm } = loadTs(join(SRC, "content", "terms", "index.ts"));

const slugs = new Set();
const ids = new Set();
let hubCount = 0;

for (const t of terms) {
  if (slugs.has(t.slug)) error(`词条 slug "${t.slug}" 重复`);
  slugs.add(t.slug);
  if (ids.has(t.id)) error(`词条 ID "${t.id}" 重复`);
  ids.add(t.id);
  if (t.hub) hubCount++;

  if (!t.summary || t.summary.length < 30) {
    error(`词条 ${t.slug} 的 summary 过短，定义必须能脱离上下文独立成立`);
  }
  if (!(t.sourceId in sources)) {
    error(`词条 ${t.slug} 的 sourceId "${t.sourceId}" 不在来源库中`);
  }
  for (const fid of t.factIds) {
    if (!(fid in facts)) {
      error(`词条 ${t.slug} 引用了不存在的事实 "${fid}"`);
    }
  }
  for (const s of t.sections) {
    for (const sid of s.sourceIds ?? []) {
      if (!(sid in sources)) {
        error(`词条 ${t.slug} 的章节「${s.heading}」引用了不存在的来源 "${sid}"`);
      }
    }
  }
  for (const r of t.related) {
    if (!slugs.has(r) && !terms.some((x) => x.slug === r)) {
      error(`词条 ${t.slug} 的相关词条 "${r}" 不存在`);
    }
  }
  if (t.productSlug && !products.some((p) => p.slug === t.productSlug)) {
    error(`词条 ${t.slug} 关联的商品 "${t.productSlug}" 不存在`);
  }
  if (t.revisions.length === 0) {
    error(`词条 ${t.slug} 缺少修订记录`);
  }
  // 词条配图必须已生成，否则 og:image 会指向 404
  const ogImage = join(ROOT, "public", "og", "wiki", `${t.slug}.jpg`);
  if (!existsSync(ogImage)) {
    error(`词条 ${t.slug} 的配图缺失：${rel(ogImage)}，请运行 npm run og:terms`);
  }
  for (const r of t.revisions) {
    if (!isValidDate(r.date)) {
      error(`词条 ${t.slug} 的修订日期 "${r.date}" 不是合法日期`);
    }
  }
  // 修订记录按最新在前排列：sitemap 的 lastmod 与 API 的 lastCheckedAt 都依赖这一顺序
  for (let i = 1; i < t.revisions.length; i++) {
    if (t.revisions[i - 1].date < t.revisions[i].date) {
      error(`词条 ${t.slug} 的修订记录未按最新在前排列（${t.revisions[i - 1].date} 应排在 ${t.revisions[i].date} 之后）`);
    }
  }
}

if (hubCount !== 1) {
  error(`主题簇必须恰好有 1 个核心词条（hub），当前为 ${hubCount} 个`);
}

/* ------------------------------------------------------------------ *
 * 9. 机器可读接口与分片必须存在
 * ------------------------------------------------------------------ */
const requiredRoutes = [
  "src/app/llms.txt/route.ts",
  "src/app/llms-full.txt/route.ts",
  "src/app/llms/products.txt/route.ts",
  "src/app/llms/faq.txt/route.ts",
  "src/app/llms/policy.txt/route.ts",
  "src/app/wiki/llms.txt/route.ts",
  "src/app/api/facts.json/route.ts",
  "src/app/sitemap.xml/route.ts",
  "src/app/sitemap-pages.xml/route.ts",
  "src/app/sitemap-products.xml/route.ts",
  "src/app/sitemap-terms.xml/route.ts",
];

for (const r of requiredRoutes) {
  if (!existsSync(join(ROOT, r))) {
    error(`机器可读入口缺失：${r}`);
  }
}

// 词条集合页的问答必须同时出现在机器可读分片里，否则 AI 读不到
{
  const { termSetFaqs } = loadTs(join(SRC, "content", "terms", "index.ts"));
  if (termSetFaqs.length === 0) {
    error("词条集合页缺少常见问题：termSetFaqs 为空");
  }
  const readableRoutes = ["src/app/wiki/llms.txt/route.ts", "src/app/llms-full.txt/route.ts"];
  for (const r of readableRoutes) {
    const text = readFileSync(join(ROOT, r), "utf8");
    if (!text.includes("termSetFaqs")) {
      error(`${r} 未引用 termSetFaqs：集合页问答未进入机器可读内容`);
    }
  }
}

/* ------------------------------------------------------------------ *
 * 10. 内部工具不得出现在生产代码里
 * ------------------------------------------------------------------ */
for (const file of collectFiles(SRC, [".ts", ".tsx"])) {
  const text = readFileSync(file, "utf8");
  if (text.includes('"/monitor"') || text.includes("'/monitor'")) {
    error(`${rel(file)} 引用了 /monitor：AI 引用监测是本地工具，不应出现在生产代码中`);
  }
}

/* ------------------------------------------------------------------ *
 * 11. 不得出现占位式外链（可核验性要求）
 * ------------------------------------------------------------------ */
const PLACEHOLDER_PATTERNS = [
  /example\.(com|org|net)/i,
  /your[-_]?(site|domain|company)/i,
  /xxx/i,
  /待补|占位|placeholder/i,
];

for (const file of collectFiles(SRC, [".ts", ".tsx"])) {
  const text = readFileSync(file, "utf8");
  const urls = text.match(/https?:\/\/[^\s"'`)]+/g) ?? [];
  for (const url of urls) {
    if (PLACEHOLDER_PATTERNS.some((re) => re.test(url))) {
      error(`${rel(file)} 出现占位式外链「${url}」：外链必须指向真实可访问的地址`);
    }
  }
}

/* ------------------------------------------------------------------ *
 * 12. 社交账号要么留空，要么是真实主页地址
 * ------------------------------------------------------------------ */
for (const [platform, url] of Object.entries(site.social ?? {})) {
  if (!url) continue;
  if (!/^https?:\/\/(weibo\.com|www\.xiaohongshu\.com|www\.douyin\.com)\//.test(url)) {
    error(`site.social.${platform}「${url}」不是已开设平台的真实主页地址`);
  }
}

/* ------------------------------------------------------------------ *
 * 输出
 * ------------------------------------------------------------------ */
for (const w of warnings) console.log(`! ${w}`);

if (errors.length) {
  console.log("");
  for (const e of errors) console.log(`✗ ${e}`);
  console.log(`\n${errors.length} 项事实一致性问题`);
  process.exit(1);
}

const factCount = Object.keys(facts).length;
const sourceCount = Object.keys(sources).length;
console.log(
  `✓ ${factCount} 条事实 / ${sourceCount} 个来源 / ${products.length} 款商品 / ${terms.length} 条词条 全部一致`
);
