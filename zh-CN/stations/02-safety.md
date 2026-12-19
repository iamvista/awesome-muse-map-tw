<!-- 本档由 scripts/build.mjs 产生，请改 data/、i18n/ 或 templates/ 再执行 build -->
# 02 权限与安全

先关掉 AI 训练、只给读取权限、敏感动作一定先问你。让它代你上网动手之前，先把界线画清楚。

## 从这里开始

📖 先读 Vista 上手教学的这一段：[权限与安全：这样开最放心](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn#%E4%BA%94%E6%AC%8A%E9%99%90%E8%88%87%E5%AE%89%E5%85%A8%E9%80%99%E6%A8%A3%E9%96%8B%E6%9C%80%E6%94%BE%E5%BF%83)

## 可以照抄的说法

> 连上 Gmail 之后，你只负责读取和整理。寄信、删信、取消订阅之前，都要先列给我看，我同意了才做。
>
> 地图整理的范例句

## 实战案例（1）

每则都写清楚身分、问题、交办方式、结果与限制。

- ⭐ [讲师与顾问：每晚把信箱里的约定加进行事历](../cases/inbox-to-calendar.md)  
  讲师、顾问：邀请信、票券与约定散在信箱里，常常漏加到行事历。

## 使用场景：征求实测（1）

使用场景是「可以这样试」的交办方式，还没有人实测。你试过了，欢迎投稿实测结果，收到后会改成正式案例。

- 🧪 [一般使用者：看诊前整理健康纪录](../scenarios/health-log-summary.md)  
  重视睡眠、运动或饮食纪录的人：纪录散在手表、手机与笔记里，看诊或回顾时很难快速说明变化。

## 这一站的资源（12）

### 教学与整理

- ⭐ [用脸书帐号就能登入的 Meta Muse 开放台湾了：上班族与社群经营者的上手教学](https://www.vista.tw/blog/meta-muse-ai-agent-taiwan-guide?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn)  
  Vista Cheng（郑纬筌） · vista.tw · 2026-12-10：从 Muse 是什么、下载连接、下指令四要素、十一个照抄情境、权限开法，到第一周试用表，一篇走完
- ⭐ [Muse 台湾开放！免费交办 AI 代理，老师 3 个情境与 5 项安全设定一次看懂](https://flipedu.parenting.com.tw/article/011267)  
  施云心 · 翻转教育 · 2026-12-10：写给老师的上手指南：教具比价、整理周行事历、巡补助公告，加上五项安全设定
- ⭐ [Muse 怎么关掉 AI 训练：3 步骤截图教学](https://muse.atmarketing.tw/guide/ai-training)  
  圭话行销（何佳勋） · 台湾 Muse 应用案例网 · 2026-12-10：「协助改善我们的 AI 模型」预设是开的，碰到信件、订单这类个资之前先照着关掉
- [Meta Muse 是什么？Meta 的 AI 代理，功能、价格与隐私疑虑](https://terryl.in/zh-tw/blog/meta-muse)  
  Terry L · 个人部落格 · 2026-11-28：汇整外媒实测与官方资讯，说明功能、方案价格与隐私争议

### 使用者案例

- ⭐ [林日璇的 Muse 资安设定：信箱交给唯读子代理，回信要先经过她](https://muse.atmarketing.tw/case/11)  
  林日璇 · 台湾 Muse 应用案例网 · 2026-12-10：信箱交给只能读取的子代理，主代理要她同意才能草拟和回复
- ⭐ [林长扬：帮 Muse 申请专属 Email，要处理的信转过去就好](https://muse.atmarketing.tw/case/10)  
  林长扬 · 台湾 Muse 应用案例网 · 2026-12-10：不把主信箱整个交出去，帮 Muse 开专属信箱，要处理的信才转过去

### 实测心得

- ⭐ [Meta Muse 台湾上线实测：云端电脑比价、寄信双重核准，网页提示注入五轮全挡](https://cyberq.tw/2026/12/10/meta-muse-taiwan-launch-test-cloud-based/)  
  Ashley Hsieh · CyberQ 赛博客 · 2026-12-10：用藏了指令的网页测了五轮提示注入，也实测比价与寄信前的双重确认
- [台湾 Meta Muse 开放注册！免费配云端电脑的全能 AI 助理](https://www.inside.com.tw/article/43131-meta-muse-taiwan-hands-on-free-cloud-computer-agent)  
  Mia · INSIDE · 2026-12-10：分析免费额度、台美功能落差、在地预约限制与资安风险

### 影片

- [\[ Meta Muse AI 第一集 \] 申请 与 实测](https://www.youtube.com/watch?v=Y-6MBABkKn4)  
  老宅男与米格鲁 · YouTube · 2026-10-04：实测订餐厅、写信、排行事历，也记录它没先问就建了行事历活动

### 延伸观点

- [给 AI 助理立三十条规矩，能挡住个资外泄吗？](https://www.vista.tw/blog/ai-assistant-30-rules-privacy?utm_source=github&utm_medium=muse-map&utm_campaign=zh-cn)  
  Vista Cheng（郑纬筌） · vista.tw · 2026-12-19：写进长期记忆的规则只是纪律，权限设定与每次核准才是防线：把三十条分成三种可靠程度，画出个资外泄路径，附五步权限盘点清单

### 官方资料

- [Introducing Muse](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)  
  Meta · Meta 新闻中心 · 2026-09：美国首发新闻稿：单次任务、长期目标，以及寄信购物前一定先问你的设计
- [Muse 隐私政策](https://muse.ai/privacy)  
  Meta · muse.ai：资料怎么使用、会不会给广告系统、怎么请它忘记，以官方条文为准

## 你有这一站的用法吗？

贴一个网址就能投稿：[30 秒投稿表单](https://tally.so/r/LDb8lj?src=station-safety-cn)。教学、实测、踩雷心得都欢迎。

---

← [01 下载、登入与连接服务](01-setup.md)　｜　[回地图首页](../README.md)　｜　[03 下指令的诀窍](03-prompting.md) →
