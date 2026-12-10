# 參與貢獻

謝謝你想讓這張地圖更好。選一個你最順手的方式就好。

## 方式一：30 秒投稿表單（推薦）

[填投稿表單](https://tally.so/r/LDb8lj?src=contributing)，必填只有網址和名字，不用登入。適合：

- 你自己寫的 Muse 教學、實測心得、影片
- 你用 Muse 做出來的網頁、工具或成品
- 你覺得值得推薦的別人的文章（請選「我推薦別人寫的」）

## 方式二：GitHub Issue 表單

[開一則推薦](https://github.com/iamvista/awesome-muse-map-tw/issues/new/choose)。回報失效連結、補正資料也用這裡。

## 方式三：直接發 PR

1. 在 `data/resources.json` 加一筆資料（欄位見下方）
2. 執行 `npm ci && node scripts/build.mjs && node scripts/lint-zh.mjs`
3. 把 data 與產生的檔案一起提交。產生檔不要手改，CI 會比對

| 欄位 | 說明 |
|---|---|
| `id` | 英文小寫與連字號，唯一 |
| `kind` | guide 教學、case 案例、review 實測、video 影片、article 觀點、community 社群、official 官方、news 新聞 |
| `title` | 原文標題，照原文不改字 |
| `url` | 原文網址 |
| `author`、`source` | 作者與刊登的平臺或媒體 |
| `date` | 發表日期，YYYY-MM-DD |
| `stations` | 站別 id，見 `data/stations.json` |
| `roles` | 適合的身分 id，見 `data/roles.json` |
| `takeaway` | 一句話重點，用自己的話寫，不要照抄原文 |
| `featured` | 維護者精選，投稿請填 false |

## 收錄標準

- 跟 Muse 有關，而且看得出實際過程：說了什麼、它做了什麼、結果如何
- 公開可讀，不需要登入或付費才看得到
- 截圖裡的電話、地址、Email、訂單編號、別人的臉都要遮掉
- 純廣告、導購文、內容農場不收

## 用字

繁體中文、臺灣用語，全形標點。CI 會跑 `scripts/lint-zh.mjs` 檢查；原文標題與專有名詞照原文，不受檢查。

## 撤下或修改

被收錄的作者想修改或撤下，請到 https://www.vista.tw/contact 告訴我們，會盡快處理。
