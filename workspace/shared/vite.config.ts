import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import type { renderToString } from "katex";
import type { Plugin } from "vite";
import { defineConfig } from "vite";

/**
 * 共享 addon 的 Vite 配置：Slidev 会把它合并进**每个**课件的构建。
 *
 * 目前有两件事：
 *
 * - B0：KaTeX 只保留 woff2 字体；
 * - A：把 `<Latex>` 的静态公式在编译期预渲染成 HTML。
 */

/* ────────────────────────────── B0 ────────────────────────────── */

/**
 * B0：KaTeX 只保留 woff2 字体。
 *
 * `katex/dist/katex.min.css` 的每个 `@font-face` 同时给了 woff2 / woff / truetype 三种格式， Vite 会把三个文件全部 emit
 * 出去 —— 每个课件多出 ~1.2MB（整个 dist 里 woff+ttf 合计 ~16MB）。 本项目浏览器目标（chrome111 / safari16.4，见 Vite 的
 * cssTarget）全部支持 woff2，所以只留 woff2。
 *
 * 实现放在 `generateBundle`：`@import url("katex/...")` 是在 Vite 的 CSS 处理阶段才被内联的， 普通的 transform
 * 钩子拿不到那段字体声明；到 generateBundle 时 CSS 与字体资源都已成型， 这时删掉 woff/ttf 资源、并把 CSS 里 对应的 `src` 分支去掉即可。
 */
const NON_WOFF2_SRC =
  /,\s*url\([^)]*?KaTeX_[^)]*?\.(?:woff|ttf)\)\s*format\("(?:woff|truetype)"\)/gu;
const KATEX_LEGACY_FONT = /KaTeX_.+\.(?:woff|ttf)$/u;

/* ────────────────────────────── A ────────────────────────────── */

/**
 * A：静态公式编译期预渲染。
 *
 * `Latex.vue` 原先在运行时 `import { renderToString } from "katex"`，于是每个课件都要带上 ~259KB 的 katex JS。 而本仓库
 * 2073 处 `<Latex>` 里 2067 处是静态字面量 —— 这些完全可以在 build 期渲染好。
 *
 * 插件扫描课件目录 + 共享 addon 里的 `.vue` / `.md`，把静态 `tex="..."` / `{ tex: "..." }` 用 katex 渲染成 HTML
 * 映射（虚拟模块，重复公式天然去重），`Latex.vue` 改成查表。 只有动态绑定（`:tex="..."`）才回落到运行时 `import("katex")`（异步
 * chunk，只有真的渲染动态公式才加载）。
 */
const VIRTUAL_ID = "virtual:courseware-katex-html";
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

// 属性里可能含 `>`（如 `tex="v_1 > v_2"`），所以引号内的内容单独成一组，不能一律用 `[^>]`
const TAG_RE = /<Latex\b(?<attrs>(?:"[^"]*"|'[^']*'|[^'">])*?)\/?>/gu;
const ATTR_TEX_RE = /\btex=(?:"(?<dtex>[^"]*)"|'(?<stex>[^']*)')/u;
const OBJ_TEX_RE = /\btex:\s*(?:"(?<dtex>(?:[^"\\]|\\.)*)"|'(?<stex>(?:[^'\\]|\\.)*)')/gu;
const SKIP_DIRS = new Set(["node_modules", "dist", ".git", ".temp", ".e2e"]);

/**
 * 还原**对象字面量**里抓到的字符串（单引号、双引号字面量都支持）。
 *
 * 源码写 `tex: "\\vec{s}"` 时，正则抓到的是 `\\vec{s}`（两个反斜杠的原样文本），而运行时 `Latex` 拿到的值是 `\vec{s}`。不还原会同时踩两个坑：
 *
 * ① 预渲染时把 `\\` 当 LaTeX 换行符、把后面的 `text{合矢量}` 当普通数学 → 控制台刷 "Unicode text character「合」used in math
 * mode" 这类警告； ② 表的 key 与运行时查表的 key 对不上 → 这些公式每次都回落到运行时 `import("katex")`，预渲染白做。
 *
 * 注意：`<Latex tex="…">` 属性走的是模板字符串，**不需要**（也不能）做这层还原——HTML 属性不认 JS 转义。
 *
 * @param value - 正则抓到的字符串字面量内容（不含两侧引号）
 * @param quote - 字面量用的是单引号还是双引号（默认双引号）
 * @returns 还原后的实际字符串
 */
const decodeStringLiteral = (value: string, quote: '"' | "'" = '"'): string => {
  if (quote === "'") {
    // 单引号字面量：先把 `\'` 还原成 `'`（JSON 不认这个转义），
    // 再把裸 `"` 转成 JSON 可接受的 `\"`，其余 `\\`、`\n` 等仍交给 JSON.parse
    const normalized = value
      .replaceAll(String.raw`\'`, "'")
      .replaceAll(String.raw`\"`, '"')
      .replaceAll('"', String.raw`\"`);

    try {
      return JSON.parse(`"${normalized}"`) as string;
    } catch {
      return value.replaceAll(String.raw`\'`, "'");
    }
  }

  try {
    return JSON.parse(`"${value}"`) as string;
  } catch {
    // 非 JSON 兼容的转义（如 `\'`、`\u{…}`）退回原来的宽松处理
    return value.replaceAll(String.raw`\"`, '"');
  }
};

const decodeEntities = (value: string): string =>
  value
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");

const collectSourceFiles = (dir: string, found: string[]): void => {
  let entries;

  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) collectSourceFiles(full, found);
    } else if (entry.name.endsWith(".vue") || entry.name.endsWith(".md")) {
      found.push(full);
    }
  }
};

const render = (
  values: Set<string>,
  displayMode: boolean,
  renderToStringFn: typeof renderToString,
): Record<string, string> => {
  const result: Record<string, string> = {};

  for (const value of values) {
    try {
      result[value] = renderToStringFn(value, { displayMode, throwOnError: false, output: "html" });
    } catch {
      // 渲染失败的公式不写入映射，运行时会回落到 katex 动态渲染
    }
  }

  return result;
};

/**
 * 扫描一份源码，把能静态求值的公式分别收进 `inline` / `display`。
 *
 * 认的写法：`<Latex tex="…">` / `<Latex tex='…'>`（含 `display`）、对象字面量 `{ tex: "…" }` / `{ tex: '…' }`；
 * 动态绑定（`:tex="…"`）不在这里处理，交给运行时。
 *
 * @param source - 一份 `.vue` / `.md` 源码
 * @param inline - 行内公式集合（原地写入、天然去重）
 * @param display - 独立公式集合（原地写入、天然去重）
 */
const collectFormulas = (source: string, inline: Set<string>, display: Set<string>): void => {
  for (const match of source.matchAll(TAG_RE)) {
    const attrs = match.groups?.attrs ?? "";

    if (attrs.includes(":tex=")) continue;

    const attrTex = ATTR_TEX_RE.exec(attrs)?.groups;
    const tex = attrTex?.dtex ?? attrTex?.stex;

    if (tex == null) continue;

    const value = decodeEntities(tex);

    if (/(?:^|\s)display(?:\s|=|$)/u.test(attrs)) display.add(value);
    else inline.add(value);
  }

  for (const match of source.matchAll(OBJ_TEX_RE)) {
    const { groups } = match;
    const tex = groups?.dtex ?? groups?.stex;

    if (tex == null) continue;

    // `dtex` 有值说明是双引号字面量；否则按单引号还原转义
    inline.add(decodeEntities(decodeStringLiteral(tex, groups?.dtex == null ? "'" : '"')));
  }
};

const katexPrerenderPlugin = (sharedRoot: string): Plugin => {
  let courseRoot = sharedRoot;

  return {
    name: "courseware:katex-prerender",
    enforce: "pre" as const,
    configResolved(config: { root: string }): void {
      courseRoot = config.root;
    },
    async load(this: { addWatchFile: (id: string) => void }, id: string): Promise<string | null> {
      if (id !== RESOLVED_ID) return null;

      const roots = [...new Set([courseRoot, sharedRoot].filter((root) => root.length > 0))];
      const files: string[] = [];

      for (const root of roots) collectSourceFiles(root, files);

      const inline = new Set<string>();
      const display = new Set<string>();

      for (const file of files) {
        this.addWatchFile(file);

        let source: string;

        try {
          source = readFileSync(file, "utf8");
        } catch {
          continue;
        }

        collectFormulas(source, inline, display);
      }

      const { renderToString } = await import("katex");

      return [
        `export const KATEX_INLINE = ${JSON.stringify(render(inline, false, renderToString))};`,
        `export const KATEX_DISPLAY = ${JSON.stringify(render(display, true, renderToString))};`,
      ].join("\n");
    },
    resolveId(id: string): string | null {
      return id === VIRTUAL_ID ? RESOLVED_ID : null;
    },
  };
};

const SHARED_ROOT = import.meta.dirname;

export default defineConfig({
  plugins: [
    katexPrerenderPlugin(SHARED_ROOT),
    {
      name: "courseware:katex-woff2-only",
      generateBundle(_options, bundle): void {
        for (const [fileName, item] of Object.entries(bundle)) {
          if (item.type === "asset" && fileName.endsWith(".css")) {
            const source =
              typeof item.source === "string"
                ? item.source
                : Buffer.from(item.source).toString("utf8");
            const next = source.replaceAll(NON_WOFF2_SRC, "");

            if (next !== source) item.source = next;
          } else if (item.type === "asset" && KATEX_LEGACY_FONT.test(fileName)) {
            Reflect.deleteProperty(bundle, fileName);
          }
        }
      },
    },
  ],
});
