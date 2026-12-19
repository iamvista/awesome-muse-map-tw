<!-- このファイルは scripts/build.mjs が生成しています。data/、i18n/、templates/ を編集して build を実行してください -->
# 02 権限と安全

AI 学習をオフにし、読み取り権限だけを渡し、重要な操作の前には必ず確認させる。代わりにネットで動いてもらう前に、まず線引きをはっきりさせましょう。

## まずはここから

📖 Vista の入門ガイドのこの部分を先に読んでください：[権限と安全：安心できる設定のしかた](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#5-%E6%A8%A9%E9%99%90%E3%81%A8%E3%82%BB%E3%82%AD%E3%83%A5%E3%83%AA%E3%83%86%E3%82%A3-%E3%81%93%E3%82%8C%E3%81%8C%E6%9C%80%E3%82%82%E5%AE%89%E5%85%A8%E3%81%AB%E9%96%8B%E3%81%8F%E6%96%B9%E6%B3%95%E3%81%A7%E3%81%99)

## そのまま使える指示文

> Gmail と連携したあとは、読み取りと整理だけを担当してください。メールの送信、削除、配信停止をする前には必ず一覧を見せて、私が同意してから実行してください。
>
> このマップでまとめた例文

## 実践事例（1）

どの事例にも、立場、課題、任せ方、結果、限界を明記しています。

- ⭐ [講師とコンサルタント：毎晩、受信箱の約束をカレンダーに登録](../cases/inbox-to-calendar.md)  
  講師、コンサルタント：招待メール、チケット、約束がメールに散らばっていて、カレンダーへの登録をよく忘れていました。

## 利用シーン：試してくれる方を募集中（1）

利用シーンは「こう任せられる」という提案で、まだ誰も試していません。試した方は結果をぜひ投稿してください。届いたら正式な事例に切り替えます。

- 🧪 [一般ユーザー：受診前に健康記録を整理](../scenarios/health-log-summary.md)  
  睡眠、運動、食事の記録を大切にしている人：記録がスマートウォッチ、スマートフォン、メモに散らばっていて、受診や振り返りのときに変化をすぐ説明できません。

## このステップのリソース（12）

### 解説とまとめ

- ⭐ [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-10：Muse とは何か、ダウンロードと連携、指示の四要素、そのまま使える十一の利用シーン、権限の設定、最初の一週間の試用表まで、一本で通して読めます
- ⭐ [Muse 台灣開放！免費交辦 AI 代理，老師 3 個情境與 5 項安全設定一次看懂](https://flipedu.parenting.com.tw/article/011267)  
  施雲心 · 翻轉教育 · 2026-12-10：教師向けの入門ガイド：教材の価格比較、週の予定の整理、補助金の公募チェック、そして五つの安全設定
- ⭐ [Muse 怎麼關掉 AI 訓練：3 步驟截圖教學](https://muse.atmarketing.tw/guide/ai-training)  
  圭話行銷（何佳勳） · 台灣 Muse 應用案例網 · 2026-12-10：「AI モデルの改善に協力する」は初期設定でオンです。メールや注文などの個人情報に触れさせる前に、手順どおりオフにしましょう
- [Meta Muse 是什麼？Meta 的 AI 代理，功能、價格與隱私疑慮](https://terryl.in/zh-tw/blog/meta-muse)  
  Terry L · 個人部落格 · 2026-11-28：海外メディアの実機レビューと公式情報をまとめ、機能、プラン料金、プライバシーをめぐる議論を解説しています

### ユーザー事例

- ⭐ [林日璇的 Muse 資安設定：信箱交給唯讀子代理，回信要先經過她](https://muse.atmarketing.tw/case/11)  
  林日璇 · 台灣 Muse 應用案例網 · 2026-12-10：メールは読み取り専用のサブエージェントに任せ、メインのエージェントはその同意がなければ下書きも返信もできない仕組みにしました
- ⭐ [林長揚：幫 Muse 申請專屬 Email，要處理的信轉過去就好](https://muse.atmarketing.tw/case/10)  
  林長揚 · 台灣 Muse 應用案例網 · 2026-12-10：メインの受信箱を丸ごと渡さず、Muse 専用のメールアドレスを作って、処理してほしいメールだけを転送しています

### 実機レビュー

- ⭐ [Meta Muse 台灣上線實測：雲端電腦比價、寄信雙重核准，網頁提示注入五輪全擋](https://cyberq.tw/2026/12/10/meta-muse-taiwan-launch-test-cloud-based/)  
  Ashley Hsieh · CyberQ 賽博客 · 2026-12-10：指示を仕込んだ Web ページでプロンプトインジェクションを五回試し、価格比較とメール送信前の二重確認も検証しています
- [台灣 Meta Muse 開放註冊！免費配雲端電腦的全能 AI 助理](https://www.inside.com.tw/article/43131-meta-muse-taiwan-hands-on-free-cloud-computer-agent)  
  Mia · INSIDE · 2026-12-10：無料枠、台湾版と米国版の機能差、現地での予約の制限、セキュリティ上のリスクを分析しています

### 動画

- [\[ Meta Muse AI 第一集 \] 申請 與 實測](https://www.youtube.com/watch?v=Y-6MBABkKn4)  
  老宅男與米格魯 · YouTube · 2026-10-04：レストラン予約、メール作成、予定の登録を試し、確認なしでカレンダーの予定を作られたことも記録しています

### 関連する視点

- [給 AI 助理立三十條規矩，能擋住個資外洩嗎？](https://www.vista.tw/blog/ai-assistant-30-rules-privacy?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-19：長期記憶に書き込んだルールは規律にすぎず、本当の防御線は権限設定と毎回の承認。30か条を3段階の信頼性に分け、個人情報の漏えい経路を図解し、5ステップの権限チェックリストつき

### 公式資料

- [Introducing Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)  
  Meta · Meta 新聞中心 · 2026-09：米国リリース時のプレスリリース：単発のタスク、長期的な目標、そしてメール送信や購入の前に必ず確認する設計
- [Muse 隱私政策](https://muse.ai/privacy)  
  Meta · muse.ai：データの使われ方、広告システムに渡されるかどうか、忘れてもらう方法。公式の条文が正となります

## このステップの使い方を知っていますか？

リンクを一つ貼るだけで投稿できます：[30 秒投稿フォーム](https://tally.so/r/LDb8lj?src=station-safety-ja)。解説、実機レビュー、失敗談も歓迎します。

---

← [01 インストールと連携](01-setup.md)　｜　[マップのトップへ](../README.md)　｜　[03 指示の出し方](03-prompting.md) →
