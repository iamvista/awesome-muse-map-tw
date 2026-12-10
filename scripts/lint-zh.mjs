#!/usr/bin/env node
/**
 * 中文用字檢查：掃所有繁中 .md 與 .json（package 檔、zh-CN、en、ja 與英日譯文檔除外）。
 * 原文標題、作者與平臺名稱照原文，不檢查：json 的 title/author/source 行，md 的連結文字。
 * 失敗訊息用「期望 vs 實際」格式，CI 與本機共用。
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    if ((f.startsWith(".") && f !== ".github") || ["node_modules", "zh-CN", "en", "ja"].includes(f)) continue;
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(md|json|yml)$/.test(f) && !/package(-lock)?\.json$/.test(f) && !/^(ja|en)\.json$|^README\.(en|ja)\.md$/.test(f)) files.push(p);
  }
})(root);

const HAN = "\\p{Script=Han}";
const rules = [
  [/台/g, "「臺」", "「台」"],
  [/批量/g, "「批次」", "「批量」"],
  [/(?<!—)—(?!—)/g, "冒號或全形標點", "單線 em dash「—」"],
  [new RegExp(`${HAN}[,:;?!](?![/\\d])`, "gu"), "全形標點", "中文後接半形標點"],
  [/神器|秒殺|躺著賺/g, "具體描述用途", "誇大用語"],
];
// 專有名詞照原文
const PROPER = [/台灣 Muse 應用案例網/g, /T客邦/g];

let fail = 0;
for (const f of files) {
  const lines = readFileSync(f, "utf8").split("\n");
  lines.forEach((line, i) => {
    if (/^\s*(```|https?:)/.test(line)) return;
    if (/^\s*"(title|author|source|url)":/.test(line)) return;
    line = line.replace(/\[([^\]]*)\]\(/g, (m, t) => "[" + "＿".repeat(t.length) + "](");
    line = line.replace(/\([^)\s]*\)/g, "()");
    for (const p of PROPER) line = line.replace(p, (m) => "＿".repeat(m.length));
    for (const [re, want, got] of rules) {
      for (const m of line.matchAll(re)) {
        if (line[m.index - 1] === "「") continue;
        fail++;
        console.log(`${f.replace(root, "")}:${i + 1}　期望 ${want}，實際 ${got}：…${line.slice(Math.max(0, m.index - 12), m.index + 12)}…`);
      }
    }
  });
}
if (fail) { console.log(`\n共 ${fail} 處需要修正`); process.exit(1); }
console.log(`用字檢查通過（${files.length} 個檔案）`);
