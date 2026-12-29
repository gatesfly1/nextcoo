/**
 * AI 引用监测报告（本地运行，不部署到线上）
 *
 * 用法：npm run citation
 *
 * 数据放在 local/ 目录，该目录已加入 .gitignore：
 * 既不会进 GitHub 公开仓库，也不会被打包部署到站点。
 *
 * 核查流程：
 *  1. 在任一 AI 检索系统里问 local/monitor.ts 里的目标问题原句
 *  2. 记录它是否引用本站，对照该问题的 keyPoints 判断引用是否准确
 *  3. 把结果追加到 local/citation-log.ts
 *  4. 重新运行本脚本，看覆盖率与引用率的变化
 */
import { existsSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createLoader } from "./lib/load-ts.mjs";

const ROOT = process.cwd();
const LOCAL = join(ROOT, "local");

const MONITOR_FILE = join(LOCAL, "monitor.ts");
const LOG_FILE = join(LOCAL, "citation-log.ts");

if (!existsSync(MONITOR_FILE) || !existsSync(LOG_FILE)) {
  console.error(
    "未找到监测数据。请确认 local/monitor.ts 与 local/citation-log.ts 存在（该目录不随仓库公开）。"
  );
  process.exit(1);
}

const loadTs = createLoader({ root: ROOT, aliases: { "@/": "src" } });
const { monitorQuestions } = loadTs(MONITOR_FILE);
const { citationLog } = loadTs(LOG_FILE);

const errors = [];

// 示例记录不计入统计，避免用示例数据撑出好看的比率
const records = citationLog.filter((r) => !r.sample);
const samples = citationLog.filter((r) => r.sample);
const checkedIds = new Set(records.map((r) => r.questionId));

const knownPaths = new Set([
  "/",
  "/products",
  "/wiki",
  "/stores",
  "/faq",
  "/process",
  "/checkout",
  "/about",
  "/contact",
]);

// 商品与词条的真实路径由项目数据推导，避免手写清单与实际路由脱节
const { products } = loadTs(join(ROOT, "src", "data", "products.ts"));
const { terms } = loadTs(join(ROOT, "src", "content", "terms", "index.ts"));
for (const p of products) knownPaths.add(`/products/${p.slug}`);
for (const t of terms) knownPaths.add(`/wiki/${t.slug}`);

const monitorIds = new Set();
for (const q of monitorQuestions) {
  if (monitorIds.has(q.id)) errors.push(`监测问题 ID "${q.id}" 重复`);
  monitorIds.add(q.id);
  if (!knownPaths.has(q.targetPath)) {
    errors.push(`监测问题 "${q.id}" 的目标页 "${q.targetPath}" 不是已知站内路径`);
  }
  if (!q.keyPoints?.length) {
    errors.push(`监测问题 "${q.id}" 缺少事实要点，无法判断引用是否准确`);
  }
}

for (const r of citationLog) {
  if (!monitorIds.has(r.questionId)) {
    errors.push(`核查记录引用了不存在的问题 ID "${r.questionId}"`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date)) {
    errors.push(`核查记录的日期 "${r.date}" 不是合法日期`);
  }
}

const cited = records.filter((r) => r.cited).length;
const accurate = records.filter((r) => r.accurate).length;
// 准确率只在已引用的记录上计算：未被引用时无从判断准不准
const accuracyBase = cited;
const coverage = monitorQuestions.length ? checkedIds.size / monitorQuestions.length : 0;
const citeRate = records.length ? cited / records.length : 0;
const accuracyRate = accuracyBase ? accurate / accuracyBase : 0;

const pct = (n) => `${(n * 100).toFixed(0)}%`;

console.log("AI 引用监测报告");
console.log("=".repeat(52));
console.log(`目标问题    ${monitorQuestions.length} 条`);
console.log(`已核查      ${checkedIds.size} 条（覆盖 ${pct(coverage)}）`);
console.log(`引用率      ${records.length ? `${pct(citeRate)}（${cited}/${records.length}）` : "暂无数据"}`);
console.log(
  `引用准确率  ${accuracyBase ? `${pct(accuracyRate)}（${accurate}/${accuracyBase}）` : "暂无数据（尚无被引用记录）"}`
);
if (samples.length) {
  console.log(`示例记录    ${samples.length} 条（不计入统计）`);
}

console.log("");
console.log("逐条状态");
console.log("-".repeat(52));

for (const group of ["品类认知", "工艺做法", "购买决策", "对比鉴别"]) {
  const list = monitorQuestions.filter((q) => q.group === group);
  if (!list.length) continue;
  console.log(`\n[${group}]`);
  for (const q of list) {
    const latest = records.find((r) => r.questionId === q.id);
    const status = !latest
      ? "待核查"
      : latest.cited
        ? latest.accurate
          ? "已引用 · 准确"
          : "已引用 · 有偏差"
        : "未引用";
    console.log(`  ${status.padEnd(16, " ")} ${q.question}`);
    console.log(`  ${" ".padEnd(16, " ")} → ${q.targetPath}　要点：${q.keyPoints.join(" / ")}`);
    if (latest) {
      console.log(`  ${" ".padEnd(16, " ")} 最近核查：${latest.date} · ${latest.engine}`);
    }
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  summary: {
    questions: monitorQuestions.length,
    checked: checkedIds.size,
    coverage: Number((coverage * 100).toFixed(1)),
    records: records.length,
    cited,
    accurate,
    citeRate: Number((citeRate * 100).toFixed(1)),
    accuracyRate: Number((accuracyRate * 100).toFixed(1)),
    accuracyBase,
  },
  questions: monitorQuestions.map((q) => ({
    ...q,
    status: records.some((r) => r.questionId === q.id) ? "checked" : "pending",
  })),
  records: [...records].sort((a, b) => b.date.localeCompare(a.date)),
};

const reportPath = join(LOCAL, "report.json");
writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
console.log("");
console.log(`报告已写入 ${resolve(reportPath)}`);

if (errors.length) {
  console.log("");
  for (const e of errors) console.log(`✗ ${e}`);
  console.log(`\n${errors.length} 项监测数据问题`);
  process.exit(1);
}
