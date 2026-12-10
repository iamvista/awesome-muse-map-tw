<!-- 本档由 scripts/build.mjs 产生，请改 data/、i18n/ 或 templates/ 再执行 build -->
# Muse 指令库

可以直接复制去试的说法，依站别排列。好指令有四个部分：要达成什么、条件限制、交付形式、什么时候要问你（见[下指令的诀窍](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E4%B8%89%E4%B8%8B%E6%8C%87%E4%BB%A4%E7%9A%84%E8%A8%A3%E7%AB%85%E8%AC%9B%E7%9B%AE%E6%A8%99%E4%B8%8D%E8%A6%81%E8%AC%9B%E6%AD%A5%E9%A9%9F)）。

试过觉得好用、或改出更好的版本？[投稿你的说法](https://tally.so/r/LDb8lj?src=prompts-cn)。

## [00 认识 Muse](stations/00-meet.md)

> 你现在可以帮我做哪些事？先列出每件事需要我开哪些权限，以及哪些事在台湾还不能做。
>
> 地图整理的范例句

## [01 下载、登入与连接服务](stations/01-setup.md)

> 我这一周只想让你读取资料，不要寄信、不要付款。帮我检查目前连上的服务，列出哪些权限可以动手做事。
>
> 地图整理的范例句

## [02 权限与安全](stations/02-safety.md)

> 连上 Gmail 之后，你只负责读取和整理。寄信、删信、取消订阅之前，都要先列给我看，我同意了才做。
>
> 地图整理的范例句

> 请整理我提供的睡眠、运动与饮食纪录，列出期间、缺漏与明显变化，并帮我写一份要问医师的问题清单。不要做诊断，也不要建议停药或改药。
>
> 🧪 出自使用场景[一般使用者：看诊前整理健康纪录](scenarios/health-log-summary.md)（征求实测）

## [03 下指令的诀窍](stations/03-prompting.md)

> 我预计在 2027 年 1 月 15 日要去大阪出差三天，帮我找 15 日早上出发、17 日晚上回来的班次，经济舱、预算一万五以内，优先长荣。列出三个选项比较价格和时间，订票前先问我。
>
> 出自[上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E4%B8%89%E4%B8%8B%E6%8C%87%E4%BB%A4%E7%9A%84%E8%A8%A3%E7%AB%85%E8%AC%9B%E7%9B%AE%E6%A8%99%E4%B8%8D%E8%A6%81%E8%AC%9B%E6%AD%A5%E9%A9%9F)

## [04 信件与行事历](stations/04-inbox.md)

> 每天早上八点，帮我看过去 24 小时的工作信件，分成三类：需要我今天回的、可以等的、纯通知。需要回的每封用两句话摘要，并写一份回复草稿给我看。
>
> 出自[上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 整理我下周的会议，标出哪几天会议超过四小时、哪些会议时间有冲突，顺便列出每场会议需要先准备的东西（从相关信件里找）。
>
> 出自[上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 请依会议笔记整理决议、负责人、期限与待确认事项，再写一封追踪信草稿。笔记里没写明的负责人或日期，不要自行补上。
>
> 🧪 出自使用场景[上班族：会后整理决议与追踪信](scenarios/meeting-follow-up.md)（征求实测）

> 请整理本周的学校通知与家人行程，标出时间冲突、需要报名或缴费的期限，以及出门前要准备的物品。不要自行报名或付款。
>
> 🧪 出自使用场景[家长：协调一周家庭行程](scenarios/family-weekly-schedule.md)（征求实测）

## [05 购物比价与订位](stations/05-shopping.md)

> 部门要买 5 台 27 吋 4K 萤幕，预算每台八千以内，帮我在 momo、PChome、虾皮比价，列出规格、价格、出货时间的比较表。
>
> 出自[上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 下周五晚上七点，信义区，12 个人聚餐，日式或韩式，人均一千以内，帮我找三家有包厢的餐厅，确认后帮我订位。
>
> 出自[上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 请比较这三个平台的同型号商品，列出含运费总价、规格差异、保固与退货条件，并附来源连结。下单前先回来问我。
>
> 🧪 出自使用场景[消费者：比总价，不只比售价](scenarios/price-compare-total.md)（征求实测）

## [06 旅行与出差](stations/06-travel.md)

> 帮我规划 2 月 3 日到 5 日的新加坡出差：去程早上、回程晚上的长荣班机，住宿要在滨海湾附近、一晚预算五千以内、评价 8 分以上。做成一个出差空间，把航班、饭店和每天行程放在一起。
>
> 出自[上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 请把我的机票、住宿与已订活动整理成每日行程，标出时间重叠、交通太赶、订单姓名或日期不一致的地方。不要自行改订或取消。
>
> 🧪 出自使用场景[旅客：出发前检查行程冲突](scenarios/trip-conflict-check.md)（征求实测）

## [07 社群经营与小店](stations/07-social.md)

> 看我 Instagram 收藏里过去三个月存的贴文，依主题分类，找出我最常收藏的五种题材，每种列出三个我可以延伸发挥的选题方向。
>
> 出自[上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E7%A4%BE%E7%BE%A4%E7%B6%93%E7%87%9F%E8%80%85%E7%AF%87)

> 帮我建立一个 1 月份的内容规划空间：每周三则 Instagram 贴文、一则 Reels，主题轮流放产品介绍、客户故事、幕后花絮。每天早上更新，提醒我当天要发什么。
>
> 出自[上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E7%A4%BE%E7%BE%A4%E7%B6%93%E7%87%9F%E8%80%85%E7%AF%87)

> 整理上周的订单，列出销量前五名的商品、哪些商品库存低于十件，以及有哪些订单还没出货。
>
> 出自[上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E7%A4%BE%E7%BE%A4%E7%B6%93%E7%87%9F%E8%80%85%E7%AF%87)

> 请整理今天的新订单与客人讯息，分成待出货、缺货、需回复、需我决定四类。不要自行回复客人，也不要处理付款或退款。
>
> 🧪 出自使用场景[小店老板：每天的订单与待回复清单](scenarios/shop-orders-todo.md)（征求实测）

> 请整理本周客人的问题，归纳成常见问题，并依我提供的范本各写一则回复草稿。涉及退款、补偿或交期承诺时，只标成需我决定，不要自行送出。
>
> 🧪 出自使用场景[客服人员：整理常见问题与回复草稿](scenarios/customer-faq-drafts.md)（征求实测）

## [08 追踪资讯与学习](stations/08-research.md)

> 每天帮我整理半导体与 AI 产业的重要新闻，只要有实质内容的，不要转载和评论文，每则三行摘要。
>
> 出自[上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 每周一帮我整理上周手摇饮产业的新品、话题和热门活动，列出可以跟上的时事梗。
>
> 出自[上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E4%B8%8A%E7%8F%AD%E6%97%8F%E7%AF%87)

> 请依这份课纲与教材，帮我做一个单元的教学大纲、两种课堂活动、作业说明与评量规准。先列出你依据的教材段落，不要自行补不存在的内容；不确定处标成待确认。
>
> 🧪 出自使用场景[老师：备课与评量规准](scenarios/lesson-plan-rubric.md)（征求实测）

> 请每周巡我指定领域的补助公告，只列我可能符合资格的，写明截止日、金额、必备文件与官方连结；资格不确定时标明原因，不要替我判断一定符合。
>
> 🧪 出自使用场景[申请者：每周巡补助公告](scenarios/grant-notice-patrol.md)（征求实测）

> 请整理我提供的睡眠、运动与饮食纪录，列出期间、缺漏与明显变化，并帮我写一份要问医师的问题清单。不要做诊断，也不要建议停药或改药。
>
> 🧪 出自使用场景[一般使用者：看诊前整理健康纪录](scenarios/health-log-summary.md)（征求实测）

## [09 做网页、小工具与进阶玩法](stations/09-build.md)

> 把这份活动资讯做成一页报名说明网页，手机上要好读，先给我预览连结，我确认之前不要公开分享。
>
> 地图整理的范例句

> 请先做一个可以操作的原型，写明输入、输出与资料会存在哪里。不要搜集不必要的个资；发布前先让我检查内容、连结与隐私设定。
>
> 🧪 出自使用场景[进阶玩家：先做一个可以试用的小工具原型](scenarios/tool-prototype.md)（征求实测）

[回地图首页](README.md)
