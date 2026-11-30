#!/usr/bin/env node
/**
 * 把 docs/ 合并成一份可打印 / 可分享的单文件：
 *   dist/PC-Buildmate-Design-Guide.md
 *
 * 源文件仍是 docs/（唯一真相源）；本脚本只做拼接 + 目录 + 统计。
 *
 * 用法：
 *   node tools/build-single-md.mjs           生成并写入 dist
 *   node tools/build-single-md.mjs --check   只比对不写；不一致 exit 1（CI 用）
 *
 * 为什么需要 `--check`：dist 是生成物，但仓库里必须有一份「能直接发出去」的版本。
 * 没有这道门禁时，改了 docs 忘了重新打包，dist 会静默落后——#204 / #219 / #229
 * 连续三次都是这样，靠人工在 GitHub 页面上偶然发现的。
 *
 * 比较前统一行尾为 LF：Windows 检出时工作区是 CRLF、仓库里存的是 LF，
 * 行尾不该被当成内容差异（否则本地跑 check 永远红）。
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TARGET = "dist/PC-Buildmate-Design-Guide.md";
const CHECK = process.argv.includes("--check");

const ORDER = [
  ["README.md", "README"],
  ["docs/00-overview.md", "00 概览"],
  ["docs/01-glossary.md", "01 术语"],
  ["docs/02-contracts.md", "02 契约语义"],
  ["docs/03-rules.md", "03 规则表"],
  ["docs/04-state-machines.md", "04 状态机"],
  ["docs/05-module-independence.md", "05 模块独立性"],
  ["docs/06-modules.md", "06 模块契约卡"],
  ["docs/07-unit-verification.md", "07 单元验证"],
  ["docs/08-testing-and-triage.md", "08 Oracle 与归因"],
  ["docs/09-ci-and-scope.md", "09 范围与 CI"],
  ["docs/10-llm-delivery.md", "10 LLM 交付"],
  ["docs/11-adr/README.md", "11 ADR 索引"],
  ["docs/11-adr/0001-mvi-revision.md", "ADR-0001"],
  ["docs/11-adr/0002-static-catalogue.md", "ADR-0002"],
  ["docs/11-adr/0003-no-runtime-llm.md", "ADR-0003"],
  ["docs/11-adr/0004-pure-jvm-domain.md", "ADR-0004"],
  ["docs/11-adr/0005-rules-as-data.md", "ADR-0005"],
  ["docs/11-adr/0006-three-state-evidence.md", "ADR-0006"],
  ["docs/12-prompt-templates.md", "12 Prompt 模板"],
  ["docs/13-risks.md", "13 风险与口径"],
  ["docs/14-team-and-milestones.md", "14 分工与里程碑"]
];

const normalizeEol = (s) => s.replace(/\r\n/g, "\n");

/** 找第一处不同的行；a = 应生成，b = 已提交。行号按 1 起、对 a 计。 */
function firstDiff(a, b) {
  const al = a.split("\n");
  const bl = b.split("\n");
  const n = Math.min(al.length, bl.length);
  for (let i = 0; i < n; i++) {
    if (al[i] !== bl[i]) return { line: i + 1, expected: al[i], actual: bl[i] };
  }
  if (al.length !== bl.length) {
    return { line: n + 1, expected: al[n] ?? "（结束）", actual: bl[n] ?? "（结束）" };
  }
  return null;
}

const clip = (line) => {
  // 控制字符必须转义再打印：孤立 \r 会让终端光标回到行首、把后半句覆盖掉，
  // 于是「两行看着一模一样」却报了不一致（CI 第一次红就是这么被误读的）。
  const t = (line ?? "")
    .trim()
    .replace(/\r/g, "\\r")
    .replace(/\t/g, "\\t");
  return t.length > 140 ? t.slice(0, 140) + "…" : t;
};

let out = "";
let toc = "";
let words = 0;
let chars = 0;

for (const [file, title] of ORDER) {
  // 先归一为 LF 再统计：否则 Windows 上每行多算一个 \r，
  // 同一个 docs/ 会报出 121697 字符、CI 报 117840 —— 日志对不上，看着像产物变了。
  const text = normalizeEol(readFileSync(join(ROOT, file), "utf8"));
  chars += text.length;
  words += text.split(/\s+/).filter(Boolean).length;
  toc += "  - " + title + "\n";
  out += "\n\n---\n\n" + text.trimEnd() + "\n";
}

// 按 /\r?\n/ 切，不能按 "\n" 切：仓库存的是 LF，但 Windows 检出（core.autocrlf=true）
// 会给行尾补 \r。.trim() 只去整个文件末尾的空白，行内的 \r 会留下，
// 于是 Windows 上读到 "v1.0\r"、Linux 上读到 "v1.0" —— 两个平台生成不同的 dist，
// 而 \r 藏在行中间，normalizeEol 的 /\r\n/ 替换也管不到它。
const version = readFileSync(join(ROOT, "docs/VERSION"), "utf8").split(/\r?\n/)[0].trim();
const header = [
  "# PC Buildmate · 设计指南（单文件版）",
  "",
  "> 版本 " + version + "  ·  由 tools/build-single-md.mjs 从 docs/ 生成，请勿手改本文件。",
  "> 源文件：README.md + docs/00..13 + docs/11-adr/*",
  "",
  "## 目录",
  "",
  toc
].join("\n");

const content = normalizeEol(header + out);

if (CHECK) {
  if (!existsSync(join(ROOT, TARGET))) {
    console.error("[bundle] ✗ " + TARGET + " 不存在");
    console.error("[bundle] 修复：node tools/build-single-md.mjs");
    process.exit(1);
  }
  const actual = normalizeEol(readFileSync(join(ROOT, TARGET), "utf8"));
  if (actual !== content) {
    const d = firstDiff(content, actual);
    console.error("[bundle] ✗ " + TARGET + " 与 docs/ 不一致：docs 改过但没重新打包？");
    if (d) {
      console.error("[bundle]   第 " + d.line + " 行起不同");
      console.error("[bundle]   已提交：" + clip(d.actual));
      console.error("[bundle]   应生成：" + clip(d.expected));
    }
    console.error("[bundle] 修复：node tools/build-single-md.mjs");
    process.exit(1);
  }
  console.log("[bundle] ✓ " + TARGET + " 与 docs/ 一致（" + ORDER.length + " 个源文件，" + chars + " 字符）");
  process.exit(0);
}

mkdirSync(join(ROOT, "dist"), { recursive: true });
writeFileSync(join(ROOT, TARGET), content);
console.log("[bundle] " + TARGET);
console.log("[bundle] 源文件 " + ORDER.length + " 个，" + chars + " 字符（约 " + Math.round(chars / 1.7) + " tokens）");
