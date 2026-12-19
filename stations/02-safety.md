<!-- 本檔由 scripts/build.mjs 產生，請改 data/、i18n/ 或 templates/ 再執行 build -->
# 02 權限與安全

先關掉 AI 訓練、只給讀取權限、敏感動作一定先問你。讓它代你上網動手之前，先把界線畫清楚。

## 從這裡開始

📖 先讀 Vista 上手教學的這一段：[權限與安全：這樣開最放心](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E4%BA%94%E6%AC%8A%E9%99%90%E8%88%87%E5%AE%89%E5%85%A8%E9%80%99%E6%A8%A3%E9%96%8B%E6%9C%80%E6%94%BE%E5%BF%83)

## 可以照抄的說法

> 連上 Gmail 之後，你只負責讀取和整理。寄信、刪信、取消訂閱之前，都要先列給我看，我同意了才做。
>
> 地圖整理的範例句

## 實戰案例（1）

每則都寫清楚身分、問題、交辦方式、結果與限制。

- ⭐ [講師與顧問：每晚把信箱裡的約定加進行事曆](../cases/inbox-to-calendar.md)  
  講師、顧問：邀請信、票券與約定散在信箱裡，常常漏加到行事曆。

## 使用場景：徵求實測（1）

使用場景是「可以這樣試」的交辦方式，還沒有人實測。你試過了，歡迎投稿實測結果，收到後會改成正式案例。

- 🧪 [一般使用者：看診前整理健康紀錄](../scenarios/health-log-summary.md)  
  重視睡眠、運動或飲食紀錄的人：紀錄散在手錶、手機與筆記裡，看診或回顧時很難快速說明變化。

## 這一站的資源（12）

### 教學與整理

- ⭐ [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-10：從 Muse 是什麼、下載連接、下指令四要素、十一個照抄情境、權限開法，到第一週試用表，一篇走完
- ⭐ [Muse 台灣開放！免費交辦 AI 代理，老師 3 個情境與 5 項安全設定一次看懂](https://flipedu.parenting.com.tw/article/011267)  
  施雲心 · 翻轉教育 · 2026-12-10：寫給老師的上手指南：教具比價、整理週行事曆、巡補助公告，加上五項安全設定
- ⭐ [Muse 怎麼關掉 AI 訓練：3 步驟截圖教學](https://muse.atmarketing.tw/guide/ai-training)  
  圭話行銷（何佳勳） · 台灣 Muse 應用案例網 · 2026-12-10：「協助改善我們的 AI 模型」預設是開的，碰到信件、訂單這類個資之前先照著關掉
- [Meta Muse 是什麼？Meta 的 AI 代理，功能、價格與隱私疑慮](https://terryl.in/zh-tw/blog/meta-muse)  
  Terry L · 個人部落格 · 2026-11-28：彙整外媒實測與官方資訊，說明功能、方案價格與隱私爭議

### 使用者案例

- ⭐ [林日璇的 Muse 資安設定：信箱交給唯讀子代理，回信要先經過她](https://muse.atmarketing.tw/case/11)  
  林日璇 · 台灣 Muse 應用案例網 · 2026-12-10：信箱交給只能讀取的子代理，主代理要她同意才能草擬和回覆
- ⭐ [林長揚：幫 Muse 申請專屬 Email，要處理的信轉過去就好](https://muse.atmarketing.tw/case/10)  
  林長揚 · 台灣 Muse 應用案例網 · 2026-12-10：不把主信箱整個交出去，幫 Muse 開專屬信箱，要處理的信才轉過去

### 實測心得

- ⭐ [Meta Muse 台灣上線實測：雲端電腦比價、寄信雙重核准，網頁提示注入五輪全擋](https://cyberq.tw/2026/12/10/meta-muse-taiwan-launch-test-cloud-based/)  
  Ashley Hsieh · CyberQ 賽博客 · 2026-12-10：用藏了指令的網頁測了五輪提示注入，也實測比價與寄信前的雙重確認
- [台灣 Meta Muse 開放註冊！免費配雲端電腦的全能 AI 助理](https://www.inside.com.tw/article/43131-meta-muse-taiwan-hands-on-free-cloud-computer-agent)  
  Mia · INSIDE · 2026-12-10：分析免費額度、臺美功能落差、在地預約限制與資安風險

### 影片

- [\[ Meta Muse AI 第一集 \] 申請 與 實測](https://www.youtube.com/watch?v=Y-6MBABkKn4)  
  老宅男與米格魯 · YouTube · 2026-10-04：實測訂餐廳、寫信、排行事曆，也記錄它沒先問就建了行事曆活動

### 延伸觀點

- [給 AI 助理立三十條規矩，能擋住個資外洩嗎？](https://www.vista.tw/blog/ai-assistant-30-rules-privacy?utm_source=github&utm_medium=muse-map&utm_campaign=zh)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-19：寫進長期記憶的規則只是紀律，權限設定與每次核准才是防線：把三十條分成三種可靠程度，畫出個資外洩路徑，附五步權限盤點清單

### 官方資料

- [Introducing Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)  
  Meta · Meta 新聞中心 · 2026-09：美國首發新聞稿：單次任務、長期目標，以及寄信購物前一定先問你的設計
- [Muse 隱私政策](https://muse.ai/privacy)  
  Meta · muse.ai：資料怎麼使用、會不會給廣告系統、怎麼請它忘記，以官方條文為準

## 你有這一站的用法嗎？

貼一個網址就能投稿：[30 秒投稿表單](https://tally.so/r/LDb8lj?src=station-safety)。教學、實測、踩雷心得都歡迎。

---

← [01 下載、登入與連接服務](01-setup.md)　｜　[回地圖首頁](../README.md)　｜　[03 下指令的訣竅](03-prompting.md) →
