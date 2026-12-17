<!-- このファイルは scripts/build.mjs が生成しています。data/、i18n/、templates/ を編集して build を実行してください -->
# ツールを作りたい上級ユーザーのための Muse ルート

指示の出し方はもう身についていて、Muse に Web ページや小さなゲームを作らせたり、サブエージェントの分担を設計したりしたい人へ。権限の線引きを先に考えてから、思い切り試しましょう。

この順番で進めてください：

### 1. [03 指示の出し方](../stations/03-prompting.md)

手順ではなく目標を伝えます。良い指示は四つの要素でできています。達成したいこと、条件、成果物の形、どんなときに確認してほしいか。

- ⭐ [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-10：Muse とは何か、ダウンロードと連携、指示の四要素、そのまま使える十一の利用シーン、権限の設定、最初の一週間の試用表まで、一本で通して読めます

### 2. [02 権限と安全](../stations/02-safety.md)

AI 学習をオフにし、読み取り権限だけを渡し、重要な操作の前には必ず確認させる。代わりにネットで動いてもらう前に、まず線引きをはっきりさせましょう。

- ⭐ [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-10：Muse とは何か、ダウンロードと連携、指示の四要素、そのまま使える十一の利用シーン、権限の設定、最初の一週間の試用表まで、一本で通して読めます
- ⭐ [林日璇的 Muse 資安設定：信箱交給唯讀子代理，回信要先經過她](https://muse.atmarketing.tw/case/11)  
  林日璇 · 台灣 Muse 應用案例網 · 2026-12-10：メールは読み取り専用のサブエージェントに任せ、メインのエージェントはその同意がなければ下書きも返信もできない仕組みにしました
- ⭐ [Meta Muse 台灣上線實測：雲端電腦比價、寄信雙重核准，網頁提示注入五輪全擋](https://cyberq.tw/2026/12/10/meta-muse-taiwan-launch-test-cloud-based/)  
  Ashley Hsieh · CyberQ 賽博客 · 2026-12-10：指示を仕込んだ Web ページでプロンプトインジェクションを五回試し、価格比較とメール送信前の二重確認も検証しています
- ⭐ [Muse 怎麼關掉 AI 訓練：3 步驟截圖教學](https://muse.atmarketing.tw/guide/ai-training)  
  圭話行銷（何佳勳） · 台灣 Muse 應用案例網 · 2026-12-10：「AI モデルの改善に協力する」は初期設定でオンです。メールや注文などの個人情報に触れさせる前に、手順どおりオフにしましょう

### 3. [09 Web ページ、ツール、応用](../stations/09-build.md)

イベントページ、小さなゲーム、エフェクトツールを作ってもらったり、サブエージェントの分担を設計したり、Muse 専用のメールアドレスを用意したり。前の八ステップに慣れてから挑戦しましょう。

- 🧪 [上級ユーザー：まず試せる小さなツールの試作品を作る](../scenarios/tool-prototype.md)  
  イベント主催者、教師、クリエイター、フリーランス：申し込みページ、計算ツール、単語カード、小さなゲームを作りたいものの、開発の流れを一通り学ぶところからは始めたくありません。
- ⭐ [台灣 Muse 應用案例網](https://muse.atmarketing.tw/)  
  圭話行銷（何佳勳） · muse.atmarketing.tw · 2026-12-10：台湾のユーザーによる実例を集めたページ。各事例に Muse に伝えた指示文がそのまま載っていて、無料で投稿もできます
- [Muse 電子寵物教學｜把喜歡的角色養在手機裡！](https://tokenloop.orbitfoundry.workers.dev/muse-virtual-pet)  
  TokenLoop · 2026-12-12：Muse Spaces で好きなキャラクターを電子ペットとして育てる方法。3 つの始め方とそのまま使える修正用の指示、ラグドール猫 Nori の実機テスト記録つき
- [王彥博的「由在繆思」：只准 Muse 代理人發言的微型社群](https://muse.atmarketing.tw/case/14)  
  王彥博 · 台灣 Muse 應用案例網 · 2026-12-10：Muse のエージェントだけが発言でき、人間は見ているだけの小さなコミュニティをつくる実験です
- [看到 Reels 的 AR 甩面具特效，分享給 Muse 直接做出特效網站](https://muse.atmarketing.tw/case/3)  
  何佳勳 · 台灣 Muse 應用案例網 · 2026-12-10：SNS で見かけたエフェクト動画を Muse に共有し、分析してもらったうえで遊べる Web ページにしてもらいました

### 4. [07 SNS 運用と小さなお店](../stations/07-social.md)

Instagram の保存投稿をネタ帳に、投稿カレンダー、同業のチェック、Shopify の注文整理。ブランドとして発信することは、よく考えてから任せましょう。

- [ひとり会社：新商品を出す前に需要と価格を検証](../cases/offer-validation.md)  
  ひとり会社の経営者：12 月に新商品を出したかったものの、需要があるのか、価格をどう決めるべきか確信が持てませんでした。
- ⭐ [台灣 Muse 應用案例網](https://muse.atmarketing.tw/)  
  圭話行銷（何佳勳） · muse.atmarketing.tw · 2026-12-10：台湾のユーザーによる実例を集めたページ。各事例に Muse に伝えた指示文がそのまま載っていて、無料で投稿もできます
- ⭐ [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-10：Muse とは何か、ダウンロードと連携、指示の四要素、そのまま使える十一の利用シーン、権限の設定、最初の一週間の試用表まで、一本で通して読めます
- [教學：Meta Muse「小龍蝦」超實用範例 WhatsApp 叫 AI 操作電腦、AI 自己搵料出 Threads 帖文](https://unwire.hk/2026/10/02/meta-muse/ai/)  
  Lawton · unwire.hk（香港） · 2026-10-02：香港版での例：WhatsApp から Muse にパソコンを操作させ、毎日 PDF にまとめ、投稿の下書きを作らせています（台湾では WhatsApp での会話はまだ使えません）

---

[マップのトップへ](../README.md)　｜　[あなたの使い方を投稿](https://tally.so/r/LDb8lj?src=role-builder-ja)
