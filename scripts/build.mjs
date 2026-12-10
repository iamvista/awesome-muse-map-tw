#!/usr/bin/env node
/**
 * 臺灣 Muse 學習資源地圖：由 data/ 手寫檔產生四語的 README、站頁、身分頁、案例、使用場景、全部清單與指令庫。
 * 繁中為源頭；zh-CN 由 OpenCC 從繁中轉換；en/ja 由 i18n/<lang>.json 的譯文產生（缺譯文會警告並退回繁中）。
 *   node scripts/build.mjs          產生檔案
 *   node scripts/build.mjs --check  只比對，產生檔與 data 不一致就失敗（CI 用）
 * NEVER 手改產生檔，改 data/、i18n/ 或 templates/ 再 build。
 * en/ja 的 CONTRIBUTING.md、MAINTAINER.md 是手寫譯文，原文改了要手動同步。
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import * as OpenCC from "opencc-js";

const root = new URL("../", import.meta.url).pathname;
const CHECK = process.argv.includes("--check");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const opt = (p) => (existsSync(join(root, p)) ? read(p) : null);
const stations = read("data/stations.json");
const roles = read("data/roles.json");
const resources = read("data/resources.json");
const cases = opt("data/cases.json") ?? [];
const scenarios = opt("data/scenarios.json") ?? [];

const FORM = "https://tally.so/r/LDb8lj";
// 開頭的語言切換列：目前語言粗體，其他連過去
const LANG_LINE = {
  zh: "<!-- BEGIN:lang -->\n**繁體中文**｜[简体中文](zh-CN/README.md)｜[English](en/README.md)｜[日本語](ja/README.md)\n<!-- END:lang -->",
  cn: "<!-- BEGIN:lang -->\n[繁體中文](../README.md)｜**简体中文**｜[English](../en/README.md)｜[日本語](../ja/README.md)\n<!-- END:lang -->",
  en: "<!-- BEGIN:lang -->\n[繁體中文](../README.md)｜[简体中文](../zh-CN/README.md)｜**English**｜[日本語](../ja/README.md)\n<!-- END:lang -->",
  ja: "<!-- BEGIN:lang -->\n[繁體中文](../README.md)｜[简体中文](../zh-CN/README.md)｜[English](../en/README.md)｜**日本語**\n<!-- END:lang -->",
};
const BADGES = {
  zh: "[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](LICENSE)\n[![語言：繁體中文](https://img.shields.io/badge/語言-繁體中文-blue.svg)](README.md)",
  en: "[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](../LICENSE)\n[![Language: English](https://img.shields.io/badge/Language-English-blue.svg)](README.md)",
  ja: "[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](../LICENSE)\n[![言語：日本語](https://img.shields.io/badge/言語-日本語-blue.svg)](README.md)",
};
const AI_MAP = "https://github.com/iamvista/awesome-ai-learning-tw";
const KIND_ORDER = ["guide", "case", "review", "video", "article", "community", "official", "news"];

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
  if (!KIND_ORDER.includes(x.kind)) errors.push(`${x.id}：期望 kind 是 ${KIND_ORDER.join("/")}，實際 ${x.kind}`);
  for (const s of x.stations ?? []) if (!sIds.has(s)) errors.push(`${x.id}：期望站別存在，實際 ${s}`);
  for (const r of x.roles ?? []) if (!rIds.has(r)) errors.push(`${x.id}：期望身分存在，實際 ${r}`);
  if (x.date && !/^\d{4}-\d{2}(-\d{2})?$/.test(x.date)) errors.push(`${x.id}：期望日期 YYYY-MM-DD，實際 ${x.date}`);
}
const cSeen = new Set();
const checkItem = (c, label, fields) => {
  for (const k of fields) if (c[k] === undefined || c[k] === "") errors.push(`${label} ${c.id ?? "?"}：期望有 ${k}，實際缺少`);
  if (cSeen.has(c.id) || seen.has(c.id)) errors.push(`${label} ${c.id}：期望 id 唯一，實際重複`);
  cSeen.add(c.id);
  for (const s of c.stations ?? []) if (!sIds.has(s)) errors.push(`${label} ${c.id}：期望站別存在，實際 ${s}`);
  for (const r of c.roles ?? []) if (!rIds.has(r)) errors.push(`${label} ${c.id}：期望身分存在，實際 ${r}`);
};
for (const c of cases) checkItem(c, "案例", ["id", "title", "persona", "problem", "how", "result", "limits", "stations", "roles", "author", "date"]);
for (const c of scenarios) checkItem(c, "使用場景", ["id", "title", "persona", "problem", "prompt", "expected", "checks", "limits", "stations", "roles"]);
for (const r of roles) for (const s of r.stations) if (!sIds.has(s)) errors.push(`身分 ${r.id}：期望站別存在，實際 ${s}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

// ---------- 語言設定 ----------
// 上手教學各段落的錨點：繁中 → 英日文章（譯文標題不同，錨點也不同）
const ANCHORS = {
  "一先搞清楚muse-是什麼不是什麼": { en: "1-first-understand-what-muse-is-and-what-it-is-not", ja: "1-まずmuse-とは何かそして何ではないのかを理解してください" },
  "六目前的限制": { en: "6-current-restrictions", ja: "6-現在の制限事項" },
  "二五分鐘上手": { en: "two-or-five-minutes-to-get-started", ja: "開始するには-2--5-分かかります" },
  "五權限與安全這樣開最放心": { en: "5-permissions-and-security-this-is-the-most-secure-way-to-open-it", ja: "5-権限とセキュリティ-これが最も安全に開く方法です" },
  "三下指令的訣竅講目標不要講步驟": { en: "3-tips-for-giving-instructions-talk-about-goals-not-steps", ja: "3-指示を与える際のヒント-手順ではなく目標について話します" },
  "上班族篇": { en: "office-workers", ja: "会社員" },
  "社群經營者篇": { en: "social-operators", ja: "ソーシャル-オペレーター" },
  "四實際可以怎麼用": { en: "4-how-to-actually-use-it", ja: "4-実際の使い方" },
  "七第一週可以這樣試": { en: "7-you-can-try-this-in-the-first-week", ja: "7-最初の-1-週間でお試しいただけます" },
};
for (const s of stations) for (const k of ["start", "also"]) if (s[k] && !ANCHORS[s[k].anchor]) errors.push(`站 ${s.id}：期望錨點 ${s[k].anchor} 有英日對應，實際沒有`);

const UI = {
  zh: {
    guide: "https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide",
    intro: "https://www.vista.tw/blog/taiwan-muse-learning-map",
    note: "<!-- 本檔由 scripts/build.mjs 產生，請改 data/、i18n/ 或 templates/ 再執行 build -->\n",
    sep: "：", list: "、", nav: "　｜　",
    kinds: { guide: "教學與整理", case: "使用者案例", review: "實測心得", video: "影片", article: "延伸觀點", community: "社群與案例站", official: "官方資料", news: "新聞報導" },
    start: "從這裡開始", startRead: "📖 先讀 Vista 上手教學的這一段：", alsoRead: "📖 也一起看：",
    copy: "可以照抄的說法", fromGuide: (u) => `出自[上手教學](${u})`, fromMap: "地圖整理的範例句",
    casesH: (n) => `實戰案例（${n}）`, casesLead: "每則都寫清楚身分、問題、交辦方式、結果與限制。",
    scH: (n) => `使用場景：徵求實測（${n}）`,
    scNote: "使用場景是「可以這樣試」的交辦方式，還沒有人實測。你試過了，歡迎投稿實測結果，收到後會改成正式案例。",
    resH: (n) => `這一站的資源（${n}）`,
    yoursH: "你有這一站的用法嗎？", yours: (u) => `貼一個網址就能投稿：[30 秒投稿表單](${u})。教學、實測、踩雷心得都歡迎。`,
    home: "回地圖首頁",
    roleH: (t) => `${t}的 Muse 路線`, roleLead: "照這個順序走：", submitYours: "投稿你的用法",
    allH: (n) => `全部資源（${n}）`, allLead: "依類型排列，⭐ 是維護者精選。每一則都連回原作者，想撤下或修改請[來信](https://www.vista.tw/contact)。",
    stationLabel: "站別",
    promptsH: "Muse 指令庫",
    promptsLead: (u) => `可以直接複製去試的說法，依站別排列。好指令有四個部分：要達成什麼、條件限制、交付形式、什麼時候要問你（見[下指令的訣竅](${u})）。`,
    promptsSubmit: (u) => `試過覺得好用、或改出更好的版本？[投稿你的說法](${u})。`,
    fromSc: (t, u) => `🧪 出自使用場景[${t}](${u})（徵求實測）`,
    c: { persona: "身分", problem: "問題", how: "交辦方式", result: "結果", limits: "限制" },
    caseFoot: (u) => `你也有類似的用法嗎？[30 秒投稿](${u})`, allCases: "全部實戰案例",
    casesIdxH: (n) => `實戰案例（${n}）`,
    casesIdxLead: "真實用過的情境，每則都寫清楚五件事：身分、問題、交辦方式、結果與限制。限制跟結果一樣重要，照抄之前先看。",
    casesIdxSubmit: (u) => `你也可以照這個格式分享自己的用法：[30 秒投稿](${u})。`,
    casesCols: "| 案例 | 身分 | 站別 |",
    s: { persona: "身分", problem: "問題", prompt: "可以這樣交辦", expected: "預期結果", checks: "人工確認點", limits: "限制" },
    scBadge: "🧪 **使用場景：徵求實測**。",
    scFoot: (u) => `**你試過了嗎？** [投稿實測結果](${u})，附上你的原文或貼文網址，寫下實際結果與踩雷的地方。`,
    allSc: "全部使用場景",
    scIdxH: (n) => `使用場景（${n}）`,
    scIdxLead: "每則都附上可以照抄的交辦方式、人工確認點與限制。已經有人實測過的，請看[實戰案例](CASES.md)。",
    scIdxSubmit: (u) => `試過其中一則？[投稿實測結果](${u})。`,
    scCols: "| 使用場景 | 身分 | 站別 |",
    tableHead: "| 站 | 解決什麼 | 案例 | 場景 | 資源 |",
    stats: (a) => `${a.st} 站路線 · ${a.c} 則實戰案例 · ${a.sc} 則使用場景 · ${a.r} 則資源 · ${a.p} 句可以照抄的說法 · ${a.au} 位作者與單位`,
  },
  en: {
    guide: "https://www.vista.tw/en/blog/meta-muse-ai-agent-taiwan-guide",
    intro: "https://www.vista.tw/en/blog/taiwan-muse-learning-map",
    note: "<!-- Generated by scripts/build.mjs. Edit data/, i18n/ or templates/ and run the build instead. -->\n",
    sep: ": ", list: ", ", nav: " | ",
    kinds: { guide: "Guides and roundups", case: "User cases", review: "Hands-on reviews", video: "Videos", article: "Perspectives", community: "Communities and case sites", official: "Official material", news: "News" },
    start: "Start here", startRead: "📖 Read this part of Vista's getting-started guide first: ", alsoRead: "📖 Also see: ",
    copy: "Prompts you can copy", fromGuide: (u) => `From the [getting-started guide](${u})`, fromMap: "Example from this map",
    casesH: (n) => `Real cases (${n})`, casesLead: "Each one spells out the persona, the problem, how the task was given, the result and the limits.",
    scH: (n) => `Use Scenarios: looking for testers (${n})`,
    scNote: "Use Scenarios are requests you could try, but nobody has tested them yet. If you try one, please submit your results and we will turn it into a real case.",
    resH: (n) => `Resources for this station (${n})`,
    yoursH: "Have a use for this station?", yours: (u) => `Paste one link to submit: [30-second submission form](${u}). Tutorials, tests and lessons from things that went wrong are all welcome.`,
    home: "Back to the map",
    roleH: (t) => `Muse route for ${t.charAt(0).toLowerCase() + t.slice(1)}`, roleLead: "Follow the stations in this order:", submitYours: "Submit your use",
    allH: (n) => `All resources (${n})`, allLead: "Grouped by type; ⭐ marks the maintainer's picks. Every entry links back to its author. To change or remove an entry, please [get in touch](https://www.vista.tw/en/contact). Most resources are in Traditional Chinese.",
    stationLabel: "Stations",
    promptsH: "Muse prompt library",
    promptsLead: (u) => `Requests you can copy and try, grouped by station. A good request has four parts: the outcome you want, the constraints, the form of the deliverable, and when it should check with you (see [writing good requests](${u})).`,
    promptsSubmit: (u) => `Found one that works, or improved it? [Submit your version](${u}).`,
    fromSc: (t, u) => `🧪 From the Use Scenario [${t}](${u}) (looking for testers)`,
    c: { persona: "Who", problem: "Problem", how: "How the task was given", result: "Result", limits: "Limits" },
    caseFoot: (u) => `Have a similar use? [Submit in 30 seconds](${u})`, allCases: "All real cases",
    casesIdxH: (n) => `Real cases (${n})`,
    casesIdxLead: "Situations people have actually tried, each covering five things: who, the problem, how the task was given, the result and the limits. The limits matter as much as the results, so read them before you copy.",
    casesIdxSubmit: (u) => `Share your own use in the same format: [submit in 30 seconds](${u}).`,
    casesCols: "| Case | Who | Stations |",
    s: { persona: "Who", problem: "Problem", prompt: "How to ask", expected: "Expected result", checks: "What you should check yourself", limits: "Limits" },
    scBadge: "🧪 **Use Scenario: looking for testers.** ",
    scFoot: (u) => `**Tried it?** [Submit your results](${u}) with a link to your post or article, and tell us what actually happened and what went wrong.`,
    allSc: "All Use Scenarios",
    scIdxH: (n) => `Use Scenarios (${n})`,
    scIdxLead: "Each comes with a request you can copy, what to check yourself and the limits. For situations people have already tested, see [real cases](CASES.md).",
    scIdxSubmit: (u) => `Tried one? [Submit your results](${u}).`,
    scCols: "| Use Scenario | Who | Stations |",
    tableHead: "| Station | What it covers | Cases | Scenarios | Resources |",
    stats: (a) => `${a.st} stations · ${a.c} real cases · ${a.sc} Use Scenarios · ${a.r} resources · ${a.p} prompts you can copy · ${a.au} authors and organizations`,
  },
  ja: {
    guide: "https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide",
    intro: "https://www.vista.tw/ja/blog/taiwan-muse-learning-map",
    note: "<!-- このファイルは scripts/build.mjs が生成しています。data/、i18n/、templates/ を編集して build を実行してください -->\n",
    sep: "：", list: "、", nav: "　｜　",
    kinds: { guide: "解説とまとめ", case: "ユーザー事例", review: "実機レビュー", video: "動画", article: "関連する視点", community: "コミュニティと事例サイト", official: "公式資料", news: "ニュース" },
    start: "まずはここから", startRead: "📖 Vista の入門ガイドのこの部分を先に読んでください：", alsoRead: "📖 あわせて読む：",
    copy: "そのまま使える指示文", fromGuide: (u) => `[入門ガイド](${u})より`, fromMap: "このマップでまとめた例文",
    casesH: (n) => `実践事例（${n}）`, casesLead: "どの事例にも、立場、課題、任せ方、結果、限界を明記しています。",
    scH: (n) => `利用シーン：試してくれる方を募集中（${n}）`,
    scNote: "利用シーンは「こう任せられる」という提案で、まだ誰も試していません。試した方は結果をぜひ投稿してください。届いたら正式な事例に切り替えます。",
    resH: (n) => `このステップのリソース（${n}）`,
    yoursH: "このステップの使い方を知っていますか？", yours: (u) => `リンクを一つ貼るだけで投稿できます：[30 秒投稿フォーム](${u})。解説、実機レビュー、失敗談も歓迎します。`,
    home: "マップのトップへ",
    roleH: (t) => `${t}のための Muse ルート`, roleLead: "この順番で進めてください：", submitYours: "あなたの使い方を投稿",
    allH: (n) => `全リソース（${n}）`, allLead: "種類別に並べています。⭐ は管理者のおすすめです。すべて作者の元ページにリンクしています。修正や掲載取り下げは[こちら](https://www.vista.tw/ja/contact)からご連絡ください。多くは繁体字中国語のリソースです。",
    stationLabel: "ステップ",
    promptsH: "Muse 指示文ライブラリ",
    promptsLead: (u) => `そのままコピーして試せる指示文を、ステップ別に並べています。よい指示には四つの要素があります：達成したいこと、条件と制約、成果物の形、確認してほしいタイミング（[指示の出し方](${u})を参照）。`,
    promptsSubmit: (u) => `うまくいった、またはもっとよい書き方を見つけたら [投稿してください](${u})。`,
    fromSc: (t, u) => `🧪 利用シーン[${t}](${u})より（試してくれる方を募集中）`,
    c: { persona: "立場", problem: "課題", how: "任せ方", result: "結果", limits: "限界" },
    caseFoot: (u) => `似た使い方をしていますか？[30 秒で投稿](${u})`, allCases: "実践事例の一覧",
    casesIdxH: (n) => `実践事例（${n}）`,
    casesIdxLead: "実際に試した場面です。どれも立場、課題、任せ方、結果、限界の五つを明記しています。限界は結果と同じくらい大事なので、まねする前に読んでください。",
    casesIdxSubmit: (u) => `同じ形式であなたの使い方も共有できます：[30 秒で投稿](${u})。`,
    casesCols: "| 事例 | 立場 | ステップ |",
    s: { persona: "立場", problem: "課題", prompt: "こう任せる", expected: "想定される結果", checks: "自分で確認すること", limits: "限界" },
    scBadge: "🧪 **利用シーン：試してくれる方を募集中。** ",
    scFoot: (u) => `**試してみましたか？** [結果を投稿](${u})してください。投稿や記事のリンクを添えて、実際の結果とつまずいた点を教えてください。`,
    allSc: "利用シーンの一覧",
    scIdxH: (n) => `利用シーン（${n}）`,
    scIdxLead: "どれもコピーできる任せ方、自分で確認すること、限界を付けています。すでに試された場面は[実践事例](CASES.md)をご覧ください。",
    scIdxSubmit: (u) => `どれかを試しましたか？[結果を投稿](${u})。`,
    scCols: "| 利用シーン | 立場 | ステップ |",
    tableHead: "| ステップ | 内容 | 事例 | シーン | リソース |",
    stats: (a) => `${a.st} ステップ · 実践事例 ${a.c} 件 · 利用シーン ${a.sc} 件 · リソース ${a.r} 件 · コピーできる指示文 ${a.p} 件 · 作者と団体 ${a.au}`,
  },
};

// 套用譯文：缺的欄位退回繁中並記下警告
const warns = [];
function localize(lang) {
  if (lang === "zh") return { stations, roles, resources, cases, scenarios };
  const t = opt(`i18n/${lang}.json`) ?? {};
  const pick = (sec, id, k, fallback) => {
    const v = t[sec]?.[id]?.[k];
    if (v === undefined || v === "") { warns.push(`${lang}：${sec}.${id}.${k} 缺譯文，暫用繁中`); return fallback; }
    return v;
  };
  return {
    stations: stations.map((s) => ({
      ...s,
      title: pick("stations", s.id, "title", s.title),
      solves: pick("stations", s.id, "solves", s.solves),
      start: { label: pick("stations", s.id, "start", s.start.label), anchor: ANCHORS[s.start.anchor][lang] },
      also: s.also && { label: pick("stations", s.id, "also", s.also.label), anchor: ANCHORS[s.also.anchor][lang] },
      prompts: s.prompts.map((p, i) => ({ ...p, text: t.stations?.[s.id]?.prompts?.[i] ?? (warns.push(`${lang}：stations.${s.id}.prompts[${i}] 缺譯文`), p.text) })),
    })),
    roles: roles.map((r) => ({ ...r, title: pick("roles", r.id, "title", r.title), intro: pick("roles", r.id, "intro", r.intro) })),
    resources: resources.map((x) => ({ ...x, takeaway: pick("resources", x.id, "takeaway", x.takeaway) })),
    cases: cases.map((c) => ({ ...c, ...Object.fromEntries(["title", "persona", "problem", "how", "result", "limits"].map((k) => [k, pick("cases", c.id, k, c[k])])) })),
    scenarios: scenarios.map((c) => ({ ...c, ...Object.fromEntries(["title", "persona", "problem", "prompt", "expected", "checks", "limits"].map((k) => [k, pick("scenarios", c.id, k, c[k])])) })),
  };
}

// ---------- 渲染一種語言 ----------
function render(lang) {
  const U = UI[lang];
  const D = localize(lang);
  const out = {};
  const track = (u) => {
    if (!/^https:\/\/www\.vista\.tw\//.test(u)) return u;
    const [base, frag] = u.split("#");
    const q = `utm_source=github&utm_medium=muse-map&utm_campaign=${lang}`;
    return `${base}${base.includes("?") ? "&" : "?"}${q}${frag ? "#" + encodeURIComponent(frag) : ""}`;
  };
  const sfx = lang === "zh" ? "" : `-${lang}`;
  const guideAt = (anchor) => track(`${U.guide}#${anchor}`);
  const form = (src) => `${FORM}?src=${src}${sfx}`;
  const stationFile = (s) => `stations/${s.no}-${s.id}.md`;
  const byId = Object.fromEntries(D.stations.map((s) => [s.id, s]));
  const sortRes = (a, b) => (b.featured - a.featured) || (b.date ?? "").localeCompare(a.date ?? "") || a.title.localeCompare(b.title, "zh-Hant");
  const inStation = (id) => D.resources.filter((x) => x.stations.includes(id)).sort(sortRes);
  const meta = (x) => [x.author, x.source !== x.author ? x.source : null, x.date].filter(Boolean).join(" · ");
  const esc = (t) => t.replace(/[[\]]/g, (c) => "\\" + c);
  const item = (x) => `- ${x.featured ? "⭐ " : ""}[${esc(x.title)}](${track(x.url)})  \n  ${meta(x)}${U.sep}${x.takeaway}`;
  const quote = (t) => t.split("\n").map((l) => `> ${l}`).join("\n");
  const caseFile = (c) => `cases/${c.id}.md`;
  const casesIn = (id) => D.cases.filter((c) => c.stations.includes(id)).sort((a, b) => (b.featured - a.featured) || a.id.localeCompare(b.id));
  const caseItem = (c, up) => `- ${c.featured ? "⭐ " : ""}[${c.title}](${up}${caseFile(c)})  \n  ${c.persona}${U.sep}${c.problem}`;
  const scFile = (c) => `scenarios/${c.id}.md`;
  const scIn = (id) => D.scenarios.filter((c) => c.stations.includes(id));
  const scItem = (c, up) => `- 🧪 [${c.title}](${up}${scFile(c)})  \n  ${c.persona}${U.sep}${c.problem}`;
  const free = (s) => s.prompts.map((p) => `${quote(p.text)}\n>\n> ${p.from === "vista" ? U.fromGuide(guideAt(s.start.anchor)) : U.fromMap}`).join("\n\n");
  const stLinks = (ids, up) => ids.map((id) => `[${byId[id].no} ${byId[id].title}](${up}${stationFile(byId[id])})`).join(U.list);
  const byFirstStation = (a, b) => byId[a.stations[0]].no.localeCompare(byId[b.stations[0]].no);

  // 站頁
  D.stations.forEach((s, i) => {
    const list = inStation(s.id);
    const prev = D.stations[i - 1];
    const next = D.stations[i + 1];
    let md = `${U.note}# ${s.no} ${s.title}\n\n${s.solves}\n\n`;
    md += `## ${U.start}\n\n${U.startRead}[${s.start.label}](${guideAt(s.start.anchor)})`;
    if (s.also) md += `\n\n${U.alsoRead}[${s.also.label}](${guideAt(s.also.anchor)})`;
    md += `\n\n## ${U.copy}\n\n${free(s)}\n\n`;
    const cs = casesIn(s.id);
    if (cs.length) md += `## ${U.casesH(cs.length)}\n\n${U.casesLead}\n\n${cs.map((c) => caseItem(c, "../")).join("\n")}\n\n`;
    const sc = scIn(s.id);
    if (sc.length) md += `## ${U.scH(sc.length)}\n\n${U.scNote}\n\n${sc.map((c) => scItem(c, "../")).join("\n")}\n\n`;
    md += `## ${U.resH(list.length)}\n\n`;
    for (const k of KIND_ORDER) {
      const l = list.filter((x) => x.kind === k);
      if (l.length) md += `### ${U.kinds[k]}\n\n${l.map(item).join("\n")}\n\n`;
    }
    md += `## ${U.yoursH}\n\n${U.yours(form(`station-${s.id}`))}\n\n---\n\n`;
    md += [prev && `← [${prev.no} ${prev.title}](${prev.no}-${prev.id}.md)`, `[${U.home}](../README.md)`, next && `[${next.no} ${next.title}](${next.no}-${next.id}.md) →`].filter(Boolean).join(U.nav) + "\n";
    out[stationFile(s)] = md;
  });

  // 身分頁
  for (const r of D.roles) {
    let md = `${U.note}# ${U.roleH(r.title)}\n\n${r.intro}\n\n${U.roleLead}\n\n`;
    r.stations.forEach((id, i) => {
      const s = byId[id];
      const picks = inStation(id).filter((x) => x.roles.includes(r.id)).slice(0, 4);
      const rc = casesIn(id).filter((c) => c.roles.includes(r.id));
      const rs = scIn(id).filter((c) => c.roles.includes(r.id));
      md += `### ${i + 1}. [${s.no} ${s.title}](../${stationFile(s)})\n\n${s.solves}\n\n`;
      const lines = [...rc.map((c) => caseItem(c, "../")), ...rs.map((c) => scItem(c, "../")), ...picks.map(item)];
      if (lines.length) md += lines.join("\n") + "\n\n";
    });
    md += `---\n\n[${U.home}](../README.md)${U.nav}[${U.submitYours}](${form(`role-${r.id}`)})\n`;
    out[`roles/${r.id}.md`] = md;
  }

  // 全部清單
  {
    let md = `${U.note}# ${U.allH(D.resources.length)}\n\n${U.allLead}\n\n`;
    for (const k of KIND_ORDER) {
      const l = D.resources.filter((x) => x.kind === k).sort(sortRes);
      if (!l.length) continue;
      md += `## ${U.kinds[k]}${lang === "en" ? ` (${l.length})` : `（${l.length}）`}\n\n`;
      md += l.map((x) => `${item(x)}  \n  ${U.stationLabel}${U.sep}${stLinks(x.stations, "")}`).join("\n") + "\n\n";
    }
    md += `[${U.home}](README.md)\n`;
    out["RESOURCES.md"] = md;
  }

  // 指令庫
  {
    let md = `${U.note}# ${U.promptsH}\n\n${U.promptsLead(guideAt(D.stations.find((s) => s.id === "prompting").start.anchor))}\n\n${U.promptsSubmit(form("prompts"))}\n\n`;
    for (const s of D.stations) {
      md += `## [${s.no} ${s.title}](${stationFile(s)})\n\n${free(s)}\n\n`;
      for (const c of scIn(s.id)) md += `${quote(c.prompt)}\n>\n> ${U.fromSc(c.title, scFile(c))}\n\n`;
    }
    md += `[${U.home}](README.md)\n`;
    out["PROMPTS.md"] = md;
  }

  // 實戰案例
  for (const c of D.cases) {
    let md = `${U.note}# ${c.title}\n\n${c.author} · ${c.date}${U.nav}${U.stationLabel}${U.sep}${stLinks(c.stations, "../")}\n\n`;
    for (const k of ["persona", "problem", "how", "result", "limits"]) md += `## ${U.c[k]}\n\n${c[k]}\n\n`;
    md += `---\n\n${U.caseFoot(form(`case-${c.id}`))}${U.nav}[${U.allCases}](../CASES.md)${U.nav}[${U.home}](../README.md)\n`;
    out[caseFile(c)] = md;
  }
  {
    let md = `${U.note}# ${U.casesIdxH(D.cases.length)}\n\n${U.casesIdxLead}\n\n${U.casesIdxSubmit(form("cases"))}\n\n${U.casesCols}\n|---|---|---|\n`;
    md += [...D.cases].sort(byFirstStation).map((c) => `| ${c.featured ? "⭐ " : ""}[${c.title}](${caseFile(c)}) | ${c.persona} | ${c.stations.map((id) => byId[id].no).join(U.list)} |`).join("\n");
    md += `\n\n[${U.home}](README.md)\n`;
    out["CASES.md"] = md;
  }

  // 使用場景
  for (const c of D.scenarios) {
    let md = `${U.note}# ${c.title}\n\n> ${U.scBadge}${U.scNote}\n\n${U.stationLabel}${U.sep}${stLinks(c.stations, "../")}\n\n`;
    for (const k of ["persona", "problem", "prompt", "expected", "checks", "limits"]) md += `## ${U.s[k]}\n\n${k === "prompt" ? quote(c[k]) : c[k]}\n\n`;
    md += `---\n\n${U.scFoot(form(`scenario-${c.id}`))}\n\n[${U.allSc}](../SCENARIOS.md)${U.nav}[${U.home}](../README.md)\n`;
    out[scFile(c)] = md;
  }
  {
    let md = `${U.note}# ${U.scIdxH(D.scenarios.length)}\n\n${U.scNote}\n\n${U.scIdxLead}\n\n${U.scCols}\n|---|---|---|\n`;
    md += [...D.scenarios].sort(byFirstStation).map((c) => `| 🧪 [${c.title}](${scFile(c)}) | ${c.persona} | ${c.stations.map((id) => byId[id].no).join(U.list)} |`).join("\n");
    md += `\n\n${U.scIdxSubmit(form("scenarios"))}\n\n[${U.home}](README.md)\n`;
    out["SCENARIOS.md"] = md;
  }

  // README
  {
    const tpl = readFileSync(join(root, lang === "zh" ? "templates/README.md" : `templates/README.${lang}.md`), "utf8");
    const table = `${U.tableHead}\n|---|---|---|---|---|\n` +
      D.stations.map((s) => `| [${s.no} ${s.title}](${stationFile(s)}) | ${s.solves} | ${casesIn(s.id).length} | ${scIn(s.id).length} | ${inStation(s.id).length} |`).join("\n");
    const roleList = D.roles.map((r) => `- [${r.title}](roles/${r.id}.md)${U.sep}${r.intro}`).join("\n");
    const stats = U.stats({
      st: D.stations.length, c: D.cases.length, sc: D.scenarios.length, r: D.resources.length,
      p: D.stations.reduce((n, s) => n + s.prompts.length, 0) + D.scenarios.length,
      au: new Set(D.resources.map((x) => x.author)).size,
    });
    out["README.md"] = U.note + tpl
      .replace("{{HEADER}}", `${BADGES[lang]}\n\n${LANG_LINE[lang]}`)
      .replace("{{STATS}}", stats)
      .replace("{{STATIONS}}", table)
      .replace("{{ROLES}}", roleList)
      .replaceAll("{{FORM}}", form("readme"))
      .replaceAll("{{GUIDE}}", track(U.guide))
      .replaceAll("{{INTRO}}", track(U.intro))
      .replaceAll("{{WEEK1}}", guideAt(ANCHORS["七第一週可以這樣試"][lang] ?? "七第一週可以這樣試"))
      .replaceAll("{{AI_MAP}}", AI_MAP);
  }
  return out;
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const all = {};
const zh = render("zh");
Object.assign(all, zh);

// zh-CN：從繁中轉，連同手寫的 CONTRIBUTING、MAINTAINER
const cn = OpenCC.Converter({ from: "tw", to: "cn" });
const zhSrc = { ...zh };
for (const f of ["CONTRIBUTING.md", "MAINTAINER.md"]) if (existsSync(join(root, f))) zhSrc[f] = readFileSync(join(root, f), "utf8");
for (const [f, md] of Object.entries(zhSrc)) {
  let s = cn(md).replace(/utm_campaign=zh(?=[)&#\s])/g, "utm_campaign=zh-cn").replace(/(\?src=[\w-]+)(?=\))/g, "$1-cn");
  s = s
    .replace(/\[!\[语言：[^\n]*/, "[![语言：简体中文](https://img.shields.io/badge/语言-简体中文-blue.svg)](README.md)")
    .replace(/<!-- BEGIN:lang -->[\s\S]*?<!-- END:lang -->/, LANG_LINE.cn)
    .replace(/\]\(LICENSE\)/g, "](../LICENSE)");
  all[`zh-CN/${f}`] = s;
}

for (const lang of ["en", "ja"]) for (const [f, md] of Object.entries(render(lang))) all[`${lang}/${f}`] = md;

// ---------- 寫出或比對 ----------
let diff = 0;
for (const [f, content] of Object.entries(all)) {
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
const uniqWarns = [...new Set(warns)];
if (uniqWarns.length) console.warn(`⚠️ 缺譯文 ${uniqWarns.length} 處（以繁中代替），例如：\n  ${uniqWarns.slice(0, 5).join("\n  ")}`);
if (CHECK && diff) process.exit(1);
console.log(`${CHECK ? "檢查" : "產生"}完成：${stations.length} 站、${roles.length} 種身分、${cases.length} 則案例、${scenarios.length} 則使用場景、${resources.length} 則資源、${Object.keys(all).length} 個檔案（四語）`);
