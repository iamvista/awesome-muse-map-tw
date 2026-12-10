# 参与贡献

谢谢你想让这张地图更好。选一个你最顺手的方式就好。

## 方式一：30 秒投稿表单（推荐）

[填投稿表单](https://tally.so/r/LDb8lj?src=contributing-cn)，必填只有网址和名字，不用登入。适合：

- 你自己写的 Muse 教学、实测心得、影片
- 你用 Muse 做出来的网页、工具或成品
- 你觉得值得推荐的别人的文章（请选「我推荐别人写的」）

## 方式二：GitHub Issue 表单

[开一则推荐](https://github.com/iamvista/awesome-muse-map-tw/issues/new/choose)。回报失效连结、补正资料也用这里。

## 方式三：直接发 PR

1. 在 `data/resources.json` 加一笔资料（栏位见下方）
2. 执行 `npm ci && node scripts/build.mjs && node scripts/lint-zh.mjs`
3. 把 data 与产生的档案一起提交。产生档不要手改，CI 会比对

| 栏位 | 说明 |
|---|---|
| `id` | 英文小写与连字号，唯一 |
| `kind` | guide 教学、case 案例、review 实测、video 影片、article 观点、community 社群、official 官方、news 新闻 |
| `title` | 原文标题，照原文不改字 |
| `url` | 原文网址 |
| `author`、`source` | 作者与刊登的平台或媒体 |
| `date` | 发表日期，YYYY-MM-DD |
| `stations` | 站别 id，见 `data/stations.json` |
| `roles` | 适合的身分 id，见 `data/roles.json` |
| `takeaway` | 一句话重点，用自己的话写，不要照抄原文 |
| `featured` | 维护者精选，投稿请填 false |

## 收录标准

- 跟 Muse 有关，而且看得出实际过程：说了什么、它做了什么、结果如何
- 公开可读，不需要登入或付费才看得到
- 截图里的电话、地址、Email、订单编号、别人的脸都要遮掉
- 纯广告、导购文、内容农场不收

## 用字

繁体中文、台湾用语，全形标点。CI 会跑 `scripts/lint-zh.mjs` 检查；原文标题与专有名词照原文，不受检查。

## 撤下或修改

被收录的作者想修改或撤下，请到 https://www.vista.tw/contact 告诉我们，会尽快处理。
