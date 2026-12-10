<!-- 本檔由 scripts/build.mjs 產生，請改 data/、i18n/ 或 templates/ 再執行 build -->
# Muse 指令庫

可以直接複製去試的說法，依站別排列。好指令有四個部分：要達成什麼、條件限制、交付形式、什麼時候要問你（見[下指令的訣竅](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E4%B8%89%E4%B8%8B%E6%8C%87%E4%BB%A4%E7%9A%84%E8%A8%A3%E7%AB%85%E8%AC%9B%E7%9B%AE%E6%A8%99%E4%B8%8D%E8%A6%81%E8%AC%9B%E6%AD%A5%E9%A9%9F)）。

試過覺得好用、或改出更好的版本？[投稿你的說法](https://tally.so/r/LDb8lj?src=prompts)。

## [00 認識 Muse](stations/00-meet.md)

> 你現在可以幫我做哪些事？先列出每件事需要我開哪些權限，以及哪些事在臺灣還不能做。
>
> 地圖整理的範例句

## [01 下載、登入與連接服務](stations/01-setup.md)

> 我這一週只想讓你讀取資料，不要寄信、不要付款。幫我檢查目前連上的服務，列出哪些權限可以動手做事。
>
> 地圖整理的範例句

## [02 權限與安全](stations/02-safety.md)

> 連上 Gmail 之後，你只負責讀取和整理。寄信、刪信、取消訂閱之前，都要先列給我看，我同意了才做。
>
> 地圖整理的範例句

> 請整理我提供的睡眠、運動與飲食紀錄，列出期間、缺漏與明顯變化，並幫我寫一份要問醫師的問題清單。不要做診斷，也不要建議停藥或改藥。
>
> 🧪 出自使用場景[一般使用者：看診前整理健康紀錄](scenarios/health-log-summary.md)（徵求實測）

## [03 下指令的訣竅](stations/03-prompting.md)

> 我預計在 2027 年 1 月 15 日要去大阪出差三天，幫我找 15 日早上出發、17 日晚上回來的班次，經濟艙、預算一萬五以內，優先長榮。列出三個選項比較價格和時間，訂票前先問我。
>
> 出自[上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E4%B8%89%E4%B8%8B%E6%8C%87%E4%BB%A4%E7%9A%84%E8%A8%A3%E7%AB%85%E8%AC%9B%E7%9B%AE%E6%A8%99%E4%B8%8D%E8%A6%81%E8%AC%9B%E6%AD%A5%E9%A9%9F)

## [04 信件與行事曆](stations/04-inbox.md)

> 每天早上八點，幫我看過去 24 小時的工作信件，分成三類：需要我今天回的、可以等的、純通知。需要回的每封用兩句話摘要，並寫一份回覆草稿給我看。
>
> 出自[上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 整理我下週的會議，標出哪幾天會議超過四小時、哪些會議時間有衝突，順便列出每場會議需要先準備的東西（從相關信件裡找）。
>
> 出自[上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 請依會議筆記整理決議、負責人、期限與待確認事項，再寫一封追蹤信草稿。筆記裡沒寫明的負責人或日期，不要自行補上。
>
> 🧪 出自使用場景[上班族：會後整理決議與追蹤信](scenarios/meeting-follow-up.md)（徵求實測）

> 請整理本週的學校通知與家人行程，標出時間衝突、需要報名或繳費的期限，以及出門前要準備的物品。不要自行報名或付款。
>
> 🧪 出自使用場景[家長：協調一週家庭行程](scenarios/family-weekly-schedule.md)（徵求實測）

## [05 購物比價與訂位](stations/05-shopping.md)

> 部門要買 5 臺 27 吋 4K 螢幕，預算每臺八千以內，幫我在 momo、PChome、蝦皮比價，列出規格、價格、出貨時間的比較表。
>
> 出自[上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 下週五晚上七點，信義區，12 個人聚餐，日式或韓式，人均一千以內，幫我找三家有包廂的餐廳，確認後幫我訂位。
>
> 出自[上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 請比較這三個平臺的同型號商品，列出含運費總價、規格差異、保固與退貨條件，並附來源連結。下單前先回來問我。
>
> 🧪 出自使用場景[消費者：比總價，不只比售價](scenarios/price-compare-total.md)（徵求實測）

## [06 旅行與出差](stations/06-travel.md)

> 幫我規劃 2 月 3 日到 5 日的新加坡出差：去程早上、回程晚上的長榮班機，住宿要在濱海灣附近、一晚預算五千以內、評價 8 分以上。做成一個出差空間，把航班、飯店和每天行程放在一起。
>
> 出自[上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 請把我的機票、住宿與已訂活動整理成每日行程，標出時間重疊、交通太趕、訂單姓名或日期不一致的地方。不要自行改訂或取消。
>
> 🧪 出自使用場景[旅客：出發前檢查行程衝突](scenarios/trip-conflict-check.md)（徵求實測）

## [07 社群經營與小店](stations/07-social.md)

> 看我 Instagram 收藏裡過去三個月存的貼文，依主題分類，找出我最常收藏的五種題材，每種列出三個我可以延伸發揮的選題方向。
>
> 出自[上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E7%A4%BE%E7%BE%A4%E7%B6%93%E7%87%9F%E8%80%85%E7%AF%87)

> 幫我建立一個 1 月份的內容規劃空間：每週三則 Instagram 貼文、一則 Reels，主題輪流放產品介紹、客戶故事、幕後花絮。每天早上更新，提醒我當天要發什麼。
>
> 出自[上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E7%A4%BE%E7%BE%A4%E7%B6%93%E7%87%9F%E8%80%85%E7%AF%87)

> 整理上週的訂單，列出銷量前五名的商品、哪些商品庫存低於十件，以及有哪些訂單還沒出貨。
>
> 出自[上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E7%A4%BE%E7%BE%A4%E7%B6%93%E7%87%9F%E8%80%85%E7%AF%87)

> 請整理今天的新訂單與客人訊息，分成待出貨、缺貨、需回覆、需我決定四類。不要自行回覆客人，也不要處理付款或退款。
>
> 🧪 出自使用場景[小店老闆：每天的訂單與待回覆清單](scenarios/shop-orders-todo.md)（徵求實測）

> 請整理本週客人的問題，歸納成常見問題，並依我提供的範本各寫一則回覆草稿。涉及退款、補償或交期承諾時，只標成需我決定，不要自行送出。
>
> 🧪 出自使用場景[客服人員：整理常見問題與回覆草稿](scenarios/customer-faq-drafts.md)（徵求實測）

## [08 追蹤資訊與學習](stations/08-research.md)

> 每天幫我整理半導體與 AI 產業的重要新聞，只要有實質內容的，不要轉載和評論文，每則三行摘要。
>
> 出自[上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 每週一幫我整理上週手搖飲產業的新品、話題和熱門活動，列出可以跟上的時事梗。
>
> 出自[上手教學](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 請依這份課綱與教材，幫我做一個單元的教學大綱、兩種課堂活動、作業說明與評量規準。先列出你依據的教材段落，不要自行補不存在的內容；不確定處標成待確認。
>
> 🧪 出自使用場景[老師：備課與評量規準](scenarios/lesson-plan-rubric.md)（徵求實測）

> 請每週巡我指定領域的補助公告，只列我可能符合資格的，寫明截止日、金額、必備文件與官方連結；資格不確定時標明原因，不要替我判斷一定符合。
>
> 🧪 出自使用場景[申請者：每週巡補助公告](scenarios/grant-notice-patrol.md)（徵求實測）

> 請整理我提供的睡眠、運動與飲食紀錄，列出期間、缺漏與明顯變化，並幫我寫一份要問醫師的問題清單。不要做診斷，也不要建議停藥或改藥。
>
> 🧪 出自使用場景[一般使用者：看診前整理健康紀錄](scenarios/health-log-summary.md)（徵求實測）

## [09 做網頁、小工具與進階玩法](stations/09-build.md)

> 把這份活動資訊做成一頁報名說明網頁，手機上要好讀，先給我預覽連結，我確認之前不要公開分享。
>
> 地圖整理的範例句

> 請先做一個可以操作的原型，寫明輸入、輸出與資料會存在哪裡。不要蒐集不必要的個資；發布前先讓我檢查內容、連結與隱私設定。
>
> 🧪 出自使用場景[進階玩家：先做一個可以試用的小工具原型](scenarios/tool-prototype.md)（徵求實測）

[回地圖首頁](README.md)
