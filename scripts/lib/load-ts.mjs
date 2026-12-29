/**
 * 轻量 TS 模块加载器
 *
 * 校验脚本需要读取项目里的 TypeScript 数据文件（facts / sources / products / terms 等）。
 * 这里用 TypeScript 的 transpileModule 把 TS 编译成 CJS，再放进 vm 里执行，
 * 支持 @/ 别名与相对路径，避免为了跑脚本引入 tsx/ts-node 之类的额外依赖。
 */
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { createRequire } from "node:module";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const ts = require("typescript");

/**
 * @param {object} options
 * @param {string} options.root 项目根目录
 * @param {Record<string, string>} [options.aliases] 别名前缀映射，如 { "@/": "src" }
 */
export function createLoader({ root, aliases = {} }) {
  const cache = new Map();

  const resolveTsPath = (target) => {
    if (existsSync(target) && statSync(target).isFile()) return target;
    for (const ext of [".ts", ".tsx", ".mjs", ".js"]) {
      if (existsSync(target + ext)) return target + ext;
    }
    for (const ext of [".ts", ".tsx"]) {
      const idx = join(target, `index${ext}`);
      if (existsSync(idx)) return idx;
    }
    return target;
  };

  const loadTs = (file) => {
    const abs = resolve(resolveTsPath(file));
    if (cache.has(abs)) return cache.get(abs);

    const src = readFileSync(abs, "utf8");
    const { outputText } = ts.transpileModule(src, {
      fileName: abs,
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        jsx: ts.JsxEmit.ReactJSX,
        esModuleInterop: true,
      },
    });

    const mod = { exports: {} };
    const fn = vm.compileFunction(
      outputText,
      ["exports", "require", "module", "__filename", "__dirname"],
      { filename: abs }
    );
    const localRequire = (id) => {
      for (const [prefix, target] of Object.entries(aliases)) {
        if (id.startsWith(prefix)) return loadTs(join(root, target, id.slice(prefix.length)));
      }
      if (id.startsWith(".")) return loadTs(resolve(dirname(abs), id));
      return require(id);
    };
    fn(mod.exports, localRequire, mod, abs, dirname(abs));

    cache.set(abs, mod.exports);
    return mod.exports;
  };

  return loadTs;
}
