<!-- このファイルは scripts/build.mjs が生成しています。data/、i18n/、templates/ を編集して build を実行してください -->
# Muse 指示文ライブラリ

そのままコピーして試せる指示文を、ステップ別に並べています。よい指示には四つの要素があります：達成したいこと、条件と制約、成果物の形、確認してほしいタイミング（[指示の出し方](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#3-%E6%8C%87%E7%A4%BA%E3%82%92%E4%B8%8E%E3%81%88%E3%82%8B%E9%9A%9B%E3%81%AE%E3%83%92%E3%83%B3%E3%83%88-%E6%89%8B%E9%A0%86%E3%81%A7%E3%81%AF%E3%81%AA%E3%81%8F%E7%9B%AE%E6%A8%99%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E8%A9%B1%E3%81%97%E3%81%BE%E3%81%99)を参照）。

うまくいった、またはもっとよい書き方を見つけたら [投稿してください](https://tally.so/r/LDb8lj?src=prompts-ja)。

## [00 Muse を知る](stations/00-meet.md)

> いまのあなたに頼めることを教えてください。それぞれ私がどの権限を許可する必要があるか、そして台湾ではまだできないことも一緒に挙げてください。
>
> このマップでまとめた例文

## [01 インストールと連携](stations/01-setup.md)

> 今週はデータの読み取りだけをお願いしたいので、メールの送信や支払いはしないでください。いま連携しているサービスを確認して、実際に操作できる権限をすべて挙げてください。
>
> このマップでまとめた例文

## [02 権限と安全](stations/02-safety.md)

> Gmail と連携したあとは、読み取りと整理だけを担当してください。メールの送信、削除、配信停止をする前には必ず一覧を見せて、私が同意してから実行してください。
>
> このマップでまとめた例文

> 私が渡す睡眠、運動、食事の記録を整理して、期間、記録の抜け、はっきりした変化を挙げ、医師に聞きたいことのリストを作ってください。診断はしないでください。服薬の中止や変更も勧めないでください。
>
> 🧪 利用シーン[一般ユーザー：受診前に健康記録を整理](scenarios/health-log-summary.md)より（試してくれる方を募集中）

## [03 指示の出し方](stations/03-prompting.md)

> 2027 年 1 月 15 日から三日間、大阪に出張する予定です。15 日の朝に出発して 17 日の夜に戻る便を探してください。エコノミークラスで予算は 15,000 台湾ドル以内、エバー航空を優先します。価格と時間を比べた選択肢を三つ挙げて、予約する前に私に確認してください。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#3-%E6%8C%87%E7%A4%BA%E3%82%92%E4%B8%8E%E3%81%88%E3%82%8B%E9%9A%9B%E3%81%AE%E3%83%92%E3%83%B3%E3%83%88-%E6%89%8B%E9%A0%86%E3%81%A7%E3%81%AF%E3%81%AA%E3%81%8F%E7%9B%AE%E6%A8%99%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E8%A9%B1%E3%81%97%E3%81%BE%E3%81%99)より

## [04 メールとカレンダー](stations/04-inbox.md)

> 毎朝 8 時に、過去 24 時間の仕事のメールを確認して三つに分けてください。今日中に返信が必要なもの、後回しでよいもの、ただのお知らせ。返信が必要なものは一通ずつ二文で要約し、返信の下書きを作って見せてください。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E4%BC%9A%E7%A4%BE%E5%93%A1)より

> 来週の会議を整理して、会議が合計四時間を超える日と、時間が重なっている会議に印を付けてください。あわせて、各会議の前に準備しておくべきことを関連メールから探して挙げてください。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E4%BC%9A%E7%A4%BE%E5%93%A1)より

> 会議メモをもとに、決定事項、担当者、期限、確認が必要な事項を整理して、フォローアップメールの下書きを書いてください。メモに書かれていない担当者や日付は、勝手に補わないでください。
>
> 🧪 利用シーン[会社員：会議後の決定事項とフォローアップメール](scenarios/meeting-follow-up.md)より（試してくれる方を募集中）

> 今週の学校からのお知らせと家族の予定を整理して、時間の重なり、申し込みや支払いが必要なものの期限、出かける前に準備する物を挙げてください。勝手に申し込みや支払いはしないでください。
>
> 🧪 利用シーン[保護者：一週間の家族の予定を調整](scenarios/family-weekly-schedule.md)より（試してくれる方を募集中）

## [05 買い物の比較と予約](stations/05-shopping.md)

> 部署で 27 インチの 4K モニターを 5 台買います。1 台あたり 8,000 台湾ドル以内で、momo、PChome、Shopee の価格を比べ、仕様、価格、出荷時期の比較表を作ってください。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E4%BC%9A%E7%A4%BE%E5%93%A1)より

> 来週金曜の夜 7 時、信義区で 12 人の会食をします。和食か韓国料理で、一人 1,000 台湾ドル以内、個室のあるお店を三軒探してください。私が確認したら予約をお願いします。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E4%BC%9A%E7%A4%BE%E5%93%A1)より

> この三つのプラットフォームで同じ型番の商品を比べて、送料込みの総額、仕様の違い、保証と返品の条件を出典リンク付きで挙げてください。注文する前に私に確認してください。
>
> 🧪 利用シーン[消費者：販売価格ではなく総額で比べる](scenarios/price-compare-total.md)より（試してくれる方を募集中）

## [06 旅行と出張](stations/06-travel.md)

> 2 月 3 日から 5 日までのシンガポール出張を計画してください。往路は朝、復路は夜のエバー航空の便で、ホテルはマリーナベイ周辺、一泊 5,000 台湾ドル以内、評価 8 点以上。出張用のスペースを作って、フライト、ホテル、毎日の日程をまとめてください。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E4%BC%9A%E7%A4%BE%E5%93%A1)より

> 私の航空券、宿泊、予約済みのアクティビティを毎日の日程にまとめて、時間の重なり、移動がきつすぎるところ、予約の名前や日付が食い違っているところに印を付けてください。勝手に予約の変更やキャンセルはしないでください。
>
> 🧪 利用シーン[旅行者：出発前に日程の食い違いをチェック](scenarios/trip-conflict-check.md)より（試してくれる方を募集中）

## [07 SNS 運用と小さなお店](stations/07-social.md)

> 私の Instagram で過去三か月に保存した投稿をテーマ別に分類して、よく保存している題材を五つ見つけてください。それぞれについて、私が発展させられる投稿ネタの方向性を三つずつ挙げてください。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E3%82%BD%E3%83%BC%E3%82%B7%E3%83%A3%E3%83%AB-%E3%82%AA%E3%83%9A%E3%83%AC%E3%83%BC%E3%82%BF%E3%83%BC)より

> 1 月のコンテンツ計画用のスペースを作ってください。毎週 Instagram の投稿を三本とリールを一本、テーマは商品紹介、お客様の声、舞台裏を順番に回します。毎朝更新して、その日に何を投稿するか知らせてください。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E3%82%BD%E3%83%BC%E3%82%B7%E3%83%A3%E3%83%AB-%E3%82%AA%E3%83%9A%E3%83%AC%E3%83%BC%E3%82%BF%E3%83%BC)より

> 先週の注文を整理して、売上上位五つの商品、在庫が 10 個を切っている商品、まだ発送していない注文を挙げてください。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E3%82%BD%E3%83%BC%E3%82%B7%E3%83%A3%E3%83%AB-%E3%82%AA%E3%83%9A%E3%83%AC%E3%83%BC%E3%82%BF%E3%83%BC)より

> 今日の新しい注文とお客様からのメッセージを整理して、発送待ち、在庫切れ、要返信、私の判断が必要、の四つに分けてください。お客様への返信は勝手にしないでください。支払いや返金の処理もしないでください。
>
> 🧪 利用シーン[小さなお店のオーナー：毎日の注文と返信待ちリスト](scenarios/shop-orders-todo.md)より（試してくれる方を募集中）

> 今週お客様から寄せられた質問を整理してよくある質問にまとめ、私が渡すテンプレートに沿ってそれぞれ返信の下書きを書いてください。返金、補償、納期の約束に関わるものは「私の判断が必要」とだけ記して、勝手に送信しないでください。
>
> 🧪 利用シーン[カスタマーサポート担当：よくある質問と返信の下書き](scenarios/customer-faq-drafts.md)より（試してくれる方を募集中）

## [08 情報収集と学び](stations/08-research.md)

> 半導体と AI 業界の重要なニュースを毎日まとめてください。中身のある記事だけにして、転載記事や論評は除き、一件につき三行で要約してください。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E4%BC%9A%E7%A4%BE%E5%93%A1)より

> 毎週月曜に、先週のドリンクスタンド業界の新商品、話題、人気キャンペーンをまとめて、乗っかれそうな時事ネタを挙げてください。
>
> [入門ガイド](https://www.vista.tw/ja/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=ja#%E4%BC%9A%E7%A4%BE%E5%93%A1)より

> このカリキュラムと教材をもとに、一つの単元の指導計画、二種類の授業活動、課題の説明、評価基準を作ってください。まず根拠にした教材の箇所を挙げ、存在しない内容を勝手に補わないでください。不確かなところは「要確認」としてください。
>
> 🧪 利用シーン[教師：授業準備と評価基準](scenarios/lesson-plan-rubric.md)より（試してくれる方を募集中）

> 私が指定した分野の補助金の公募を毎週チェックして、私が資格を満たしていそうなものだけを挙げてください。締め切り、金額、必要書類、公式リンクを明記し、資格が確かでないものは理由を書いてください。必ず条件を満たすと私の代わりに判断しないでください。
>
> 🧪 利用シーン[申請者：補助金の公募を毎週チェック](scenarios/grant-notice-patrol.md)より（試してくれる方を募集中）

> 私が渡す睡眠、運動、食事の記録を整理して、期間、記録の抜け、はっきりした変化を挙げ、医師に聞きたいことのリストを作ってください。診断はしないでください。服薬の中止や変更も勧めないでください。
>
> 🧪 利用シーン[一般ユーザー：受診前に健康記録を整理](scenarios/health-log-summary.md)より（試してくれる方を募集中）

## [09 Web ページ、ツール、応用](stations/09-build.md)

> このイベント情報を、申し込み案内の 1 ページの Web ページにしてください。スマートフォンで読みやすくして、まずプレビューのリンクをください。私が確認するまでは公開や共有をしないでください。
>
> このマップでまとめた例文

> まず操作できる試作品を作って、入力、出力、データの保存場所を明記してください。不要な個人情報は集めないでください。公開する前に、内容、リンク、プライバシー設定を私に確認させてください。
>
> 🧪 利用シーン[上級ユーザー：まず試せる小さなツールの試作品を作る](scenarios/tool-prototype.md)より（試してくれる方を募集中）

[マップのトップへ](README.md)
