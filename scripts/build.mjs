#!/usr/bin/env node
/**
 * 臺灣 Muse 學習資源地圖：由 data/ 三個手寫檔產生 README、站頁、身分頁、全部清單與指令庫。
 * 繁中為主，zh-CN 由 OpenCC 自動轉換；en/ja 的 README 是手寫譯文，不由本腳本產生。
 *   node scripts/build.mjs          產生檔案
 *   node scripts/build.mjs --check  只比對，產生檔與 data 不一致就失敗（CI 用）
 * NEVER 手改產生檔，改 data/ 或 templates/ 再 build。
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import * as OpenCC from "opencc-js";

const root = new URL("../", import.meta.url).pathname;
const CHECK = process.argv.includes("--check");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const stations = read("data/stations.json");
const roles = read("data/roles.json");
const resources = read("data/resources.json");
const cases = existsSync(join(root, "data/cases.json")) ? read("data/cases.json") : [];
const scenarios = existsSync(join(root, "data/scenarios.json")) ? read("data/scenarios.json") : [];

const REPO = "https://github.com/iamvista/awesome-muse-map-tw";
const FORM = "https://tally.so/r/LDb8lj";
const GUIDE = "https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide";
const AI_MAP = "https://github.com/iamvista/awesome-ai-learning-tw";
const KINDS = {
  guide: "教學與整理",
  case: "使用者案例",
  review: "實測心得",
  video: "影片",
  article: "延伸觀點",
  community: "社群與案例站",
  official: "官方資料",
  news: "新聞報導",
};

// ---------- 驗證 ----------
const errors = [];
const sIds = new Set(stations.map((s) => s.id));
const rIds = new Set(roles.map((r) => r.id));
const seen = new Set();
const seenUrl = new Set();
for (const x of resources) {
  for (const k of ["id", "kind", "title", "url", "author", "source", "stations", "roles", "takeaway"])
    if (x[k] === undefined || x[k] === "") errors.push(`${x.id ?? "?"}：期望有 ${k}，實際缺少`);
  if (seen.has(x.id)) errors.push(`${x.id}：期望 id 唯一，實際重複`);
  if (seenUrl.has(x.url)) errors.push(`${x.id}：期望網址唯一，實際重複 ${x.url}`);
  seen.add(x.id);
  seenUrl.add(x.url);
  if (!KINDS[x.kind]) errors.push(`${x.id}：期望 kind 是 ${Object.keys(KINDS).join("/")}，實際 ${x.kind}`);
  for (const s of x.stations ?? []) if (!sIds.has(s)) errors.push(`${x.id}：期望站別存在，實際 ${s}`);
  for (const r of x.roles ?? []) if (!rIds.has(r)) errors.push(`${x.id}：期望身分存在，實際 ${r}`);
  if (x.date && !/^\d{4}-\d{2}(-\d{2})?$/.test(x.date)) errors.push(`${x.id}：期望日期 YYYY-MM-DD，實際 ${x.date}`);
}
const cSeen = new Set();
for (const c of cases) {
  for (const k of ["id", "title", "persona", "problem", "how", "result", "limits", "stations", "roles", "author", "date"])
    if (c[k] === undefined || c[k] === "") errors.push(`案例 ${c.id ?? "?"}：期望有 ${k}，實際缺少`);
  if (cSeen.has(c.id) || seen.has(c.id)) errors.push(`案例 ${c.id}：期望 id 唯一，實際重複`);
  cSeen.add(c.id);
  for (const s of c.stations ?? []) if (!sIds.has(s)) errors.push(`案例 ${c.id}：期望站別存在，實際 ${s}`);
  for (const r of c.roles ?? []) if (!rIds.has(r)) errors.push(`案例 ${c.id}：期望身分存在，實際 ${r}`);
}
for (const c of scenarios) {
  for (const k of ["id", "title", "persona", "problem", "prompt", "expected", "checks", "limits", "stations", "roles"])
    if (c[k] === undefined || c[k] === "") errors.push(`使用場景 ${c.id ?? "?"}：期望有 ${k}，實際缺少`);
  if (cSeen.has(c.id) || seen.has(c.id)) errors.push(`使用場景 ${c.id}：期望 id 唯一，實際重複`);
  cSeen.add(c.id);
  for (const s of c.stations ?? []) if (!sIds.has(s)) errors.push(`使用場景 ${c.id}：期望站別存在，實際 ${s}`);
  for (const r of c.roles ?? []) if (!rIds.has(r)) errors.push(`使用場景 ${c.id}：期望身分存在，實際 ${r}`);
}
for (const r of roles) for (const s of r.stations) if (!sIds.has(s)) errors.push(`身分 ${r.id}：期望站別存在，實際 ${s}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

// ---------- 工具 ----------
// 連回 vista.tw 加來源參數，後臺才分得出地圖帶來的流量
const track = (u, lang = "zh") => {
  if (!/^https:\/\/www\.vista\.tw\//.test(u)) return u;
  const [base, frag] = u.split("#");
  const q = `utm_source=github&utm_medium=muse-map&utm_campaign=${lang}`;
  return `${base}${base.includes("?") ? "&" : "?"}${q}${frag ? "#" + encodeURIComponent(frag) : ""}`;
};
const guideAt = (anchor) => track(`${GUIDE}#${anchor}`);
const form = (src) => `${FORM}?src=${src}`;
const stationFile = (s) => `stations/${s.no}-${s.id}.md`;
const byId = Object.fromEntries(stations.map((s) => [s.id, s]));
const sortRes = (a, b) => (b.featured - a.featured) || (b.date ?? "").localeCompare(a.date ?? "") || a.title.localeCompare(b.title, "zh-Hant");
const inStation = (id) => resources.filter((x) => x.stations.includes(id)).sort(sortRes);
const meta = (x) => [x.author, x.source !== x.author ? x.source : null, x.date].filter(Boolean).join(" · ");
const esc = (t) => t.replace(/[[\]]/g, (c) => "\\" + c);
const item = (x, up = "") =>
  `- ${x.featured ? "⭐ " : ""}[${esc(x.title)}](${track(x.url)})  \n  ${meta(x)}：${x.takeaway}`;
const quote = (t) => t.split("\n").map((l) => `> ${l}`).join("\n");
const note = "<!-- 本檔由 scripts/build.mjs 產生，請改 data/ 或 templates/ 再執行 build -->\n";
const caseFile = (c) => `cases/${c.id}.md`;
const casesIn = (id) => cases.filter((c) => c.stations.includes(id)).sort((a, b) => (b.featured - a.featured) || a.title.localeCompare(b.title, "zh-Hant"));
const caseItem = (c, up) => `- ${c.featured ? "⭐ " : ""}[${c.title}](${up}${caseFile(c)})  \n  ${c.persona}：${c.problem}`;
const scFile = (c) => `scenarios/${c.id}.md`;
const scIn = (id) => scenarios.filter((c) => c.stations.includes(id));
const scItem = (c, up) => `- 🧪 [${c.title}](${up}${scFile(c)})  \n  ${c.persona}：${c.problem}`;
const SC_NOTE = "使用場景是「可以這樣試」的交辦方式，還沒有人實測。你試過了，歡迎投稿實測結果，收到後會改成正式案例。";
const free = (s) => s.prompts.map((p) => `${quote(p.text)}\n>\n> ${p.from === "vista" ? `出自[上手教學](${guideAt(s.start.anchor)})` : "地圖整理的範例句"}`).join("\n\n");

const out = {};

// ---------- 站頁 ----------
stations.forEach((s, i) => {
  const list = inStation(s.id);
  const groups = Object.keys(KINDS)
    .map((k) => [k, list.filter((x) => x.kind === k)])
    .filter(([, l]) => l.length);
  const prev = stations[i - 1];
  const next = stations[i + 1];
  let md = `${note}# ${s.no} ${s.title}\n\n${s.solves}\n\n`;
  md += `## 從這裡開始\n\n📖 先讀 Vista 上手教學的這一段：[${s.start.label}](${guideAt(s.start.anchor)})`;
  if (s.also) md += `\n\n📖 也一起看：[${s.also.label}](${guideAt(s.also.anchor)})`;
  md += `\n\n## 可以照抄的說法\n\n${free(s)}\n\n`;
  const cs = casesIn(s.id);
  if (cs.length) md += `## 實戰案例（${cs.length}）\n\n每則都寫清楚身分、問題、交辦方式、結果與限制。\n\n${cs.map((c) => caseItem(c, "../")).join("\n")}\n\n`;
  const sc = scIn(s.id);
  if (sc.length) md += `## 使用場景：徵求實測（${sc.length}）\n\n${SC_NOTE}\n\n${sc.map((c) => scItem(c, "../")).join("\n")}\n\n`;
  md += `## 這一站的資源（${list.length}）\n\n`;
  for (const [k, l] of groups) md += `### ${KINDS[k]}\n\n${l.map((x) => item(x)).join("\n")}\n\n`;
  md += `## 你有這一站的用法嗎？\n\n貼一個網址就能投稿：[30 秒投稿表單](${form(`station-${s.id}`)})。教學、實測、踩雷心得都歡迎。\n\n---\n\n`;
  md += [prev && `← [${prev.no} ${prev.title}](${prev.no}-${prev.id}.md)`, `[回地圖首頁](../README.md)`, next && `[${next.no} ${next.title}](${next.no}-${next.id}.md) →`].filter(Boolean).join("　｜　") + "\n";
  out[stationFile(s)] = md;
});

// ---------- 身分頁 ----------
for (const r of roles) {
  let md = `${note}# ${r.title}的 Muse 路線\n\n${r.intro}\n\n照這個順序走：\n\n`;
  r.stations.forEach((id, i) => {
    const s = byId[id];
    const picks = inStation(id).filter((x) => x.roles.includes(r.id)).slice(0, 4);
    md += `### ${i + 1}. [${s.no} ${s.title}](../${stationFile(s)})\n\n${s.solves}\n\n`;
    const rc = casesIn(id).filter((c) => c.roles.includes(r.id));
    const rs = scIn(id).filter((c) => c.roles.includes(r.id));
    if (picks.length || rc.length || rs.length) md += [...rc.map((c) => caseItem(c, "../")), ...rs.map((c) => scItem(c, "../")), ...picks.map((x) => item(x))].join("\n") + "\n\n";
  });
  md += `---\n\n[回地圖首頁](../README.md)　｜　[投稿你的用法](${form(`role-${r.id}`)})\n`;
  out[`roles/${r.id}.md`] = md;
}

// ---------- 全部清單 ----------
{
  let md = `${note}# 全部資源（${resources.length}）\n\n依類型排列，⭐ 是維護者精選。每一則都連回原作者，想撤下或修改請[來信](https://www.vista.tw/contact)。\n\n`;
  for (const k of Object.keys(KINDS)) {
    const l = resources.filter((x) => x.kind === k).sort(sortRes);
    if (!l.length) continue;
    md += `## ${KINDS[k]}（${l.length}）\n\n`;
    md += l.map((x) => `${item(x)}  \n  站別：${x.stations.map((id) => `[${byId[id].no} ${byId[id].title}](${stationFile(byId[id])})`).join("、")}`).join("\n") + "\n\n";
  }
  md += `[回地圖首頁](README.md)\n`;
  out["RESOURCES.md"] = md;
}

// ---------- 指令庫 ----------
{
  let md = `${note}# Muse 指令庫\n\n可以直接複製去試的說法，依站別排列。好指令有四個部分：要達成什麼、條件限制、交付形式、什麼時候要問你（見[下指令的訣竅](${guideAt("三下指令的訣竅講目標不要講步驟")})）。\n\n`;
  md += `試過覺得好用、或改出更好的版本？[投稿你的說法](${form("prompts")})。\n\n`;
  for (const s of stations) {
    md += `## [${s.no} ${s.title}](${stationFile(s)})\n\n${free(s)}\n\n`;
    for (const c of scIn(s.id)) md += `${quote(c.prompt)}\n>\n> 🧪 出自使用場景[${c.title}](${scFile(c)})（徵求實測）\n\n`;
  }
  md += `[回地圖首頁](README.md)\n`;
  out["PROMPTS.md"] = md;
}

// ---------- 實戰案例 ----------
for (const c of cases) {
  const st = c.stations.map((id) => `[${byId[id].no} ${byId[id].title}](../${stationFile(byId[id])})`).join("、");
  let md = `${note}# ${c.title}\n\n${c.author} · ${c.date}　｜　站別：${st}\n\n`;
  md += `## 身分\n\n${c.persona}\n\n## 問題\n\n${c.problem}\n\n## 交辦方式\n\n${c.how}\n\n## 結果\n\n${c.result}\n\n## 限制\n\n${c.limits}\n\n`;
  md += `---\n\n你也有類似的用法嗎？[30 秒投稿](${form(`case-${c.id}`)})　｜　[全部實戰案例](../CASES.md)　｜　[回地圖首頁](../README.md)\n`;
  out[caseFile(c)] = md;
}
{
  let md = `${note}# 實戰案例（${cases.length}）\n\n真實用過的情境，每則都寫清楚五件事：身分、問題、交辦方式、結果與限制。限制跟結果一樣重要，照抄之前先看。\n\n`;
  md += `你也可以照這個格式分享自己的用法：[30 秒投稿](${form("cases")})。\n\n`;
  md += "| 案例 | 身分 | 站別 |\n|---|---|---|\n";
  md += [...cases].sort((a, b) => a.stations[0].localeCompare(b.stations[0]) || 0).sort((a, b) => byId[a.stations[0]].no.localeCompare(byId[b.stations[0]].no))
    .map((c) => `| ${c.featured ? "⭐ " : ""}[${c.title}](${caseFile(c)}) | ${c.persona} | ${c.stations.map((id) => byId[id].no).join("、")} |`).join("\n");
  md += `\n\n[回地圖首頁](README.md)\n`;
  out["CASES.md"] = md;
}

// ---------- 使用場景 ----------
for (const c of scenarios) {
  const st = c.stations.map((id) => `[${byId[id].no} ${byId[id].title}](../${stationFile(byId[id])})`).join("、");
  let md = `${note}# ${c.title}\n\n> 🧪 **使用場景：徵求實測**。${SC_NOTE}\n\n站別：${st}\n\n`;
  md += `## 身分\n\n${c.persona}\n\n## 問題\n\n${c.problem}\n\n## 可以這樣交辦\n\n${quote(c.prompt)}\n\n`;
  md += `## 預期結果\n\n${c.expected}\n\n## 人工確認點\n\n${c.checks}\n\n## 限制\n\n${c.limits}\n\n`;
  md += `---\n\n**你試過了嗎？** [投稿實測結果](${form(`scenario-${c.id}`)})，附上你的原文或貼文網址，寫下實際結果與踩雷的地方。\n\n[全部使用場景](../SCENARIOS.md)　｜　[回地圖首頁](../README.md)\n`;
  out[scFile(c)] = md;
}
{
  let md = `${note}# 使用場景（${scenarios.length}）\n\n${SC_NOTE}\n\n每則都附上可以照抄的交辦方式、人工確認點與限制。已經有人實測過的，請看[實戰案例](CASES.md)。\n\n`;
  md += "| 使用場景 | 身分 | 站別 |\n|---|---|---|\n";
  md += [...scenarios].sort((a, b) => byId[a.stations[0]].no.localeCompare(byId[b.stations[0]].no))
    .map((c) => `| 🧪 [${c.title}](${scFile(c)}) | ${c.persona} | ${c.stations.map((id) => byId[id].no).join("、")} |`).join("\n");
  md += `\n\n試過其中一則？[投稿實測結果](${form("scenarios")})。\n\n[回地圖首頁](README.md)\n`;
  out["SCENARIOS.md"] = md;
}

// ---------- README ----------
{
  const tpl = readFileSync(join(root, "templates/README.md"), "utf8");
  const table =
    "| 站 | 解決什麼 | 案例 | 場景 | 資源 |\n|---|---|---|---|---|\n" +
    stations.map((s) => `| [${s.no} ${s.title}](${stationFile(s)}) | ${s.solves} | ${casesIn(s.id).length} | ${scIn(s.id).length} | ${inStation(s.id).length} |`).join("\n");
  const roleList = roles.map((r) => `- [${r.title}](roles/${r.id}.md)：${r.intro}`).join("\n");
  const prompts = stations.reduce((n, s) => n + s.prompts.length, 0) + scenarios.length;
  const authors = new Set(resources.map((x) => x.author)).size;
  out["README.md"] = note + tpl
    .replace("{{STATS}}", `${stations.length} 站路線 · ${cases.length} 則實戰案例 · ${scenarios.length} 則使用場景 · ${resources.length} 則資源 · ${prompts} 句可以照抄的說法 · ${authors} 位作者與單位`)
    .replace("{{STATIONS}}", table)
    .replace("{{ROLES}}", roleList)
    .replaceAll("{{FORM}}", form("readme"))
    .replaceAll("{{GUIDE}}", track(GUIDE))
    .replaceAll("{{WEEK1}}", guideAt("七第一週可以這樣試"))
    .replaceAll("{{AI_MAP}}", AI_MAP);
}

// ---------- 繁中手寫頁 ----------
for (const f of ["CONTRIBUTING.md", "MAINTAINER.md"]) {
  const p = join(root, f);
  if (existsSync(p)) out[`__src__/${f}`] = readFileSync(p, "utf8");
}

// ---------- zh-CN ----------
const cn = OpenCC.Converter({ from: "tw", to: "cn" });
for (const [f, md] of Object.entries(out)) {
  const name = f.replace("__src__/", "");
  let s = cn(md).replace(/utm_campaign=zh(?=[)&#\s])/g, "utm_campaign=zh-cn");
  // zh-CN 在子目錄：連到 en/ja/LICENSE 與語言切換列要往上一層
  s = s
    .replace("[简体中文](zh-CN/README.md)", "[繁體中文](../README.md)")
    .replace(/\]\((en|ja)\/README\.md\)/g, "](../$1/README.md)")
    .replace(/\]\(LICENSE\)/g, "](../LICENSE)");
  // 站內連結相對路徑不變，連到 repo 根目錄的手寫頁也一併有 zh-CN 版
  out[`zh-CN/${name}`] = s;
}
for (const f of Object.keys(out)) if (f.startsWith("__src__/")) delete out[f];

// ---------- 寫出或比對 ----------
let diff = 0;
for (const [f, content] of Object.entries(out)) {
  const p = join(root, f);
  const cur = existsSync(p) ? readFileSync(p, "utf8") : null;
  if (cur === content) continue;
  if (CHECK) {
    diff++;
    console.error(`期望 ${f} 與 data 一致，實際不一致：請執行 node scripts/build.mjs`);
  } else {
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, content);
  }
}
if (CHECK && diff) process.exit(1);
console.log(`${CHECK ? "檢查" : "產生"}完成：${stations.length} 站、${roles.length} 種身分、${cases.length} 則案例、${scenarios.length} 則使用場景、${resources.length} 則資源、${Object.keys(out).length} 個檔案`);
