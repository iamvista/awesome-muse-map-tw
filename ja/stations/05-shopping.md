<!-- このファイルは scripts/build.mjs が生成しています。data/、i18n/、templates/ を編集して build を実行してください -->
# 05 買い物の比較と予約

momo、PChome、Shopee をまたいだ価格比較、値下がりの追跡、レストランの予約。注文や支払いの前には、必ずあなたに確認が入ります。

## まずはここから

📖 Vista の入門ガイドのこの部分を先に読んでください：[会社員編：社内購買の価格比較と会食の予約](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E4%BC%9A%E7%A4%BE%E5%93%A1)

## そのまま使える指示文

> 部署で 27 インチの 4K モニターを 5 台買います。1 台あたり 8,000 台湾ドル以内で、momo、PChome、Shopee の価格を比べ、仕様、価格、出荷時期の比較表を作ってください。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E4%BC%9A%E7%A4%BE%E5%93%A1)より

> 来週金曜の夜 7 時、信義区で 12 人の会食をします。和食か韓国料理で、一人 1,000 台湾ドル以内、個室のあるお店を三軒探してください。私が確認したら予約をお願いします。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E4%BC%9A%E7%A4%BE%E5%93%A1)より

## 利用シーン：試してくれる方を募集中（1）

利用シーンは「こう任せられる」という提案で、まだ誰も試していません。試した方は結果をぜひ投稿してください。届いたら正式な事例に切り替えます。

- 🧪 [消費者：販売価格ではなく総額で比べる](../scenarios/price-compare-total.md)  
  一般の消費者、購買担当者：同じ型番でも、プラットフォームによって価格、仕様、保証が違います。販売価格だけを見ると買い間違えやすくなります。

## このステップのリソース（9）

### 解説とまとめ

- ⭐ [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-10：Muse とは何か、ダウンロードと連携、指示の四要素、そのまま使える十一の利用シーン、権限の設定、最初の一週間の試用表まで、一本で通して読めます
- ⭐ [Muse 台灣開放！免費交辦 AI 代理，老師 3 個情境與 5 項安全設定一次看懂](https://flipedu.parenting.com.tw/article/011267)  
  施雲心 · 翻轉教育 · 2026-12-10：教師向けの入門ガイド：教材の価格比較、週の予定の整理、補助金の公募チェック、そして五つの安全設定
- [Meta Muse 台灣開放了！免 VPN 註冊教學、邀請碼與 4 個實測用法](https://gretatsai.com/meta-muse/)  
  蔡明淳 · 明淳說 · 2026-12-10：登録方法と四つの実例：台南の旅程、除湿機の価格比較、一週間の献立、イベントページ

### 実機レビュー

- ⭐ [Meta Muse 台灣上線實測：雲端電腦比價、寄信雙重核准，網頁提示注入五輪全擋](https://cyberq.tw/2026/12/10/meta-muse-taiwan-launch-test-cloud-based/)  
  Ashley Hsieh · CyberQ 賽博客 · 2026-12-10：指示を仕込んだ Web ページでプロンプトインジェクションを五回試し、価格比較とメール送信前の二重確認も検証しています
- [Muse是什麼？實測Meta爆紅AI助理：免費額度大方，3個玩法比ChatGPT更像助理！](https://www.bnext.com.tw/article/92505/muse-tutorial-hands-on)  
  李先泰 · 數位時代 · 2026-12-10：ダウンロードと性格設定から始めて、朝のブリーフィング、品切れと値下がりの追跡、Instagram の保存投稿を旅程にする使い方を試しています
- [Meta Muse 怎麼用？台灣下載、免費額度、價格與 3 個任務實測](https://abmedia.io/meta-muse-guide)  
  Elponcrab · 鏈新聞 ABMedia · 2026-12-03：台湾株の終値、信義区での予約、一日の旅程という三つのタスクで試し、間違えた点も記録しています
- [Meta Muse完整教學｜打雜怎麼用？5個日常與工作實測案例](https://www.gvm.com.tw/article/133924)  
  曾子軒 · 遠見雜誌 · 2026-10-21：メールとカレンダーへのアクセスを許可した五つの実例：返信漏れのメール、イベントメールから予定への登録、中古品の価格比較

### 動画

- [Meta Muse 實測三週：10 個讓我省下大把時間的用法](https://www.youtube.com/watch?v=ARMaDt5JBUg)  
  于為暢（暢哥） · YouTube · 2026-10-09：三週間使った十の使い方：サイト構築、航空券の追跡、中古品の出品、日本語レッスンづくり

### ニュース

- [Meta Muse 正式在台灣上線！免費下載、怎麼用，11 家台灣合作夥伴能幫你做什麼](https://oakmega.com/blog/meta-muse-taiwan)  
  Samuel Jeng · OakMega 部落格 · 2026-12-10：台湾でのリリース情報と、11 社の現地提携パートナーが代わりにしてくれることをまとめています

## このステップの使い方を知っていますか？

リンクを一つ貼るだけで投稿できます：[30 秒投稿フォーム](https://tally.so/r/LDb8lj?src=station-shopping-ja)。解説、実機レビュー、失敗談も歓迎します。

---

← [04 メールとカレンダー](04-inbox.md)　｜　[マップのトップへ](../README.md)　｜　[06 旅行と出張](06-travel.md) →
