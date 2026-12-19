<!-- このファイルは scripts/build.mjs が生成しています。data/、i18n/、templates/ を編集して build を実行してください -->
# AI エージェントを初めて使う人のための Muse ルート

ChatGPT と会話したことはあっても、AI に代わりにネットで作業してもらったことはまだない人へ。まず安全設定を済ませてから、小さなことを一つ任せてみましょう。

この順番で進めてください：

### 1. [00 Muse を知る](../stations/00-meet.md)

Muse とは何か、Meta AI と何が違うのか、台湾版でまだできないことは何か。できることの範囲を先に知っておけば、無駄な手間がかかりません。

- [訂閱 Claude 就能用的 Claude Duet，現在正式對臺灣開放了：上班族、接案者與小老闆的上手教學](https://www.vista.tw/blog/claude-duet-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-11：記事の後半で Muse、Claude Duet、ChatGPT Dots を比較：誰が使えるか、費用、つながるサービス、それぞれの得意分野
- ⭐ [台灣 Muse 應用案例網](https://muse.atmarketing.tw/)  
  圭話行銷（何佳勳） · muse.atmarketing.tw · 2026-12-10：台湾のユーザーによる実例を集めたページ。各事例に Muse に伝えた指示文がそのまま載っていて、無料で投稿もできます
- ⭐ [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-10：Muse とは何か、ダウンロードと連携、指示の四要素、そのまま使える十一の利用シーン、権限の設定、最初の一週間の試用表まで、一本で通して読めます
- [大家寫的 Muse 文章彙整](https://muse.atmarketing.tw/articles)  
  圭話行銷（何佳勳） · 台灣 Muse 應用案例網 · 2026-12-10：台湾のクリエイターとメディアによる Muse の実機レビュー、使い方、感想のまとめ。各記事に一行の要点付き

### 2. [01 インストールと連携](../stations/01-setup.md)

五分でインストールして名前を付け、Gmail やカレンダーと連携します。無料枠と有料プランの仕組みもここで押さえます。

- ⭐ [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-10：Muse とは何か、ダウンロードと連携、指示の四要素、そのまま使える十一の利用シーン、権限の設定、最初の一週間の試用表まで、一本で通して読めます
- [圖解》Meta Muse登陸台灣！免費AI助理關掉App也能工作，下載、註冊、中文設定一次看](https://www.storm.mg/lifestyle/11189564)  
  魏甫丞 · 風傳媒 · 2026-12-10：ダウンロードと中国語設定を図解し、引っ越し業者の比較、毎日のニュース要約、東京の旅程の頼み方を紹介しています
- [Clement Tang 的 Muse 應用 101：12 個上手重點](https://muse.atmarketing.tw/case/4)  
  Clement Tang · 台灣 Muse 應用案例網 · 2026-12-10：使い始めのポイント十二個。最初は「受信箱をスキャンして、私の代わりにできることを 5 つ挙げて」から
- [Meta AI代理Muse登台！支援momo與Klook跨服務協作、Muse Charm尚未開放訂購](https://mashdigi.com/meta-muse-ai-agent-taiwan-launch/)  
  mashdigi · 2026-12-10：台湾版で使えるサービス間の連携と、Muse Charm のハードウェアがまだ注文できないこと

### 3. [02 権限と安全](../stations/02-safety.md)

AI 学習をオフにし、読み取り権限だけを渡し、重要な操作の前には必ず確認させる。代わりにネットで動いてもらう前に、まず線引きをはっきりさせましょう。

- 🧪 [一般ユーザー：受診前に健康記録を整理](../scenarios/health-log-summary.md)  
  睡眠、運動、食事の記録を大切にしている人：記録がスマートウォッチ、スマートフォン、メモに散らばっていて、受診や振り返りのときに変化をすぐ説明できません。
- ⭐ [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-10：Muse とは何か、ダウンロードと連携、指示の四要素、そのまま使える十一の利用シーン、権限の設定、最初の一週間の試用表まで、一本で通して読めます
- ⭐ [Muse 怎麼關掉 AI 訓練：3 步驟截圖教學](https://muse.atmarketing.tw/guide/ai-training)  
  圭話行銷（何佳勳） · 台灣 Muse 應用案例網 · 2026-12-10：「AI モデルの改善に協力する」は初期設定でオンです。メールや注文などの個人情報に触れさせる前に、手順どおりオフにしましょう
- [給 AI 助理立三十條規矩，能擋住個資外洩嗎？](https://www.vista.tw/blog/ai-assistant-30-rules-privacy?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-19：長期記憶に書き込んだルールは規律にすぎず、本当の防御線は権限設定と毎回の承認。30か条を3段階の信頼性に分け、個人情報の漏えい経路を図解し、5ステップの権限チェックリストつき
- [台灣 Meta Muse 開放註冊！免費配雲端電腦的全能 AI 助理](https://www.inside.com.tw/article/43131-meta-muse-taiwan-hands-on-free-cloud-computer-agent)  
  Mia · INSIDE · 2026-12-10：無料枠、台湾版と米国版の機能差、現地での予約の制限、セキュリティ上のリスクを分析しています

### 4. [03 指示の出し方](../stations/03-prompting.md)

手順ではなく目標を伝えます。良い指示は四つの要素でできています。達成したいこと、条件、成果物の形、どんなときに確認してほしいか。

- ⭐ [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-10：Muse とは何か、ダウンロードと連携、指示の四要素、そのまま使える十一の利用シーン、権限の設定、最初の一週間の試用表まで、一本で通して読めます
- [Clement Tang 的 Muse 應用 101：12 個上手重點](https://muse.atmarketing.tw/case/4)  
  Clement Tang · 台灣 Muse 應用案例網 · 2026-12-10：使い始めのポイント十二個。最初は「受信箱をスキャンして、私の代わりにできることを 5 つ挙げて」から
- [Muse 官方案例與應用整理](https://muse.atmarketing.tw/official)  
  圭話行銷（何佳勳） · 台灣 Muse 應用案例網 · 2026-12-10：Meta が公式に紹介した使い方、最初の提携パートナー、中小企業向けの例を一ページにまとめ、各段落に出典を付けています

### 5. [05 買い物の比較と予約](../stations/05-shopping.md)

momo、PChome、Shopee をまたいだ価格比較、値下がりの追跡、レストランの予約。注文や支払いの前には、必ずあなたに確認が入ります。

- 🧪 [消費者：販売価格ではなく総額で比べる](../scenarios/price-compare-total.md)  
  一般の消費者、購買担当者：同じ型番でも、プラットフォームによって価格、仕様、保証が違います。販売価格だけを見ると買い間違えやすくなります。
- ⭐ [用臉書帳號就能登入的 Meta Muse 開放臺灣了：上班族與社群經營者的上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja)  
  Vista Cheng（鄭緯筌） · vista.tw · 2026-12-10：Muse とは何か、ダウンロードと連携、指示の四要素、そのまま使える十一の利用シーン、権限の設定、最初の一週間の試用表まで、一本で通して読めます
- [Meta Muse 台灣開放了！免 VPN 註冊教學、邀請碼與 4 個實測用法](https://gretatsai.com/meta-muse/)  
  蔡明淳 · 明淳說 · 2026-12-10：登録方法と四つの実例：台南の旅程、除湿機の価格比較、一週間の献立、イベントページ
- [Muse是什麼？實測Meta爆紅AI助理：免費額度大方，3個玩法比ChatGPT更像助理！](https://www.bnext.com.tw/article/92505/muse-tutorial-hands-on)  
  李先泰 · 數位時代 · 2026-12-10：ダウンロードと性格設定から始めて、朝のブリーフィング、品切れと値下がりの追跡、Instagram の保存投稿を旅程にする使い方を試しています
- [Meta Muse 怎麼用？台灣下載、免費額度、價格與 3 個任務實測](https://abmedia.io/meta-muse-guide)  
  Elponcrab · 鏈新聞 ABMedia · 2026-12-03：台湾株の終値、信義区での予約、一日の旅程という三つのタスクで試し、間違えた点も記録しています

---

[マップのトップへ](../README.md)　｜　[あなたの使い方を投稿](https://tally.so/r/LDb8lj?src=role-beginner-ja)
