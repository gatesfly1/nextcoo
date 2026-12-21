/**
 * 逐文件语法检查：定位中文文案里误用的直双引号等语法问题
 * 用法：node scripts/check-syntax.mjs
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const root = process.argv[2] ?? "src";
const files = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full);
    else if ([".ts", ".tsx"].includes(extname(full))) files.push(full);
  }
}
walk(root);

let bad = 0;
for (const file of files) {
  const src = readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const diags = sf.parseDiagnostics ?? [];
  if (diags.length) {
    bad++;
    console.log(`\n✗ ${file}`);
    for (const d of diags.slice(0, 5)) {
      const { line, character } = sf.getLineAndCharacterOfPosition(d.start);
      const lineText = src.split(/\r?\n/)[line];
      console.log(
        `  L${line + 1}:${character + 1}  ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`
      );
      console.log(`    > ${lineText?.trim()}`);
    }
  }
}

console.log(bad === 0 ? `\n✓ ${files.length} 个文件语法全部通过` : `\n${bad} 个文件存在语法错误`);
process.exit(bad === 0 ? 0 : 1);
