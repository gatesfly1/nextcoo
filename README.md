# 襄味牛面 · 襄阳牛肉面代购

产地直发的襄阳牛肉面代购站。手工碱面、牛油汤底、大块牛肉、牛杂与海带，
不用飞一趟襄阳，在家也煮得出那碗碱面。

**官网**：https://nextcoo.cn

## 商品目录

| 商品 | 规格 / 净含量 | 参考价 | 起售量 |
| --- | --- | --- | --- |
| [襄阳牛肉面](https://nextcoo.cn/products/xiangyang-beef-noodle) | 面条 + 配料 192 克（面条 120 克） | ¥12 / 盒 | 3 盒 |
| [襄阳牛杂面](https://nextcoo.cn/products/xiangyang-offal-noodle) | 面条 + 配料 192 克（面条 120 克） | ¥12 / 盒 | 3 盒 |
| [襄阳海带面](https://nextcoo.cn/products/xiangyang-seaweed-noodle) | 面条 + 配料 192 克（面条 120 克） | ¥9 / 盒 | 3 盒 |

三款均为 3 盒起售，每盒含干碱面、牛肉（或牛杂、海带）、牛油、调味粉、蔬菜共 5 包。
价格随季节与原料波动，以商品详情页当日价格为准。

## 配送与售后

- **湖北省内**：16:00 前付款当日发出，次日达
- **全国其他地区**：常温商品 48 小时内发出
- **配送限制**：三款面品均为常温代发，全国可发
- **破损处理**：签收后 24 小时内拍照反馈，直接补发或全额退款，无需寄回
- **支付方式**：微信支付、支付宝、银行卡、企业对公转账
- **开票**：电子普通发票 3 个工作日内发送至预留邮箱；专用发票需提供开票资料

## 如何下单

不填表单，扫码即下单：

1. 在 [全部商品](https://nextcoo.cn/products) 选择商品与规格
2. 点「立即购买」，系统当场生成一张 9:16 竖版下单小票（含商品、规格、数量、单价、合计与订单编号）
3. 扫小票上的客服微信二维码，把小票转发给客服
4. 客服在微信里确认收货地址，30 分钟内响应
5. 付款后进入产地现做现装环节

完整说明见 [下单方式](https://nextcoo.cn/checkout)。

## 联系我们

| 项目 | 信息 |
| --- | --- |
| 客服微信 | 微信号 `zsy80118`（昵称 `盖茨飞`，扫 [下单方式页](https://nextcoo.cn/checkout) 的二维码添加） |
| 客服时间 | 每日 09:00 - 22:00 |
| 运营主体 | 襄阳漫溯网络工作室 |
| 统一社会信用代码 | 92420602MAERCYGG8K |
| 发货地 | 湖北省襄阳市襄城区尹集乡紫薇园路023号襄水电商产业园226室 |

更多：[联系我们](https://nextcoo.cn/contact) · [常见问题](https://nextcoo.cn/faq) · [代购流程](https://nextcoo.cn/process) · [关于我们](https://nextcoo.cn/about)

## 事实与来源

站内所有可核验数值集中在 `src/content/facts.ts`，每条事实都带来源 ID 与核验日期：

| 事实 | 值 | 来源 |
| --- | --- | --- |
| 净含量 | 面条 + 配料 192 克（面条 120 克） | 生产方包装标示 |
| 保质期 | 12 个月 | 生产方包装标示 |
| 生产许可证编号 | SC10742060760411 | 国家市场监督管理总局（食品生产许可获证企业信息查询平台） |
| 统一社会信用代码 | 92420602MAERCYGG8K | 国家企业信用信息公示系统 |
| 湖北省内时效 | 16:00 前付款当日发出，省内次日达 | 本站政策 |
| 破损处理 | 签收后 24 小时内拍照反馈，补发或全额退款 | 本站政策 |

来源库在 `src/content/sources.ts`；页面、`llms.txt`、`llms-full.txt` 全部从事实层读取，
改动只发生在一处。运行 `npm run check:facts` 可校验跨文件口径是否一致。

## 牛肉面百科（/wiki）

`/wiki` 是独立于店铺的主题词条区，面向「襄阳牛肉面是什么」这类问题。

- 词条数据：`src/content/terms/`
- 页面：`/wiki`（索引）、`/wiki/{slug}`（词条页）
- 机器可读：`/wiki/llms.txt`（索引）、`/wiki/llms/{slug}`（单词条全文）、`/api/wiki/{slug}`（结构化 JSON）
- 结构化数据：`DefinedTermSet` / `DefinedTerm` / `Article`（含 `citation`）/ `FAQPage`

词条正文里的数值引用事实层，每个章节可挂来源，页尾保留修订记录。
新增词条：在 `src/content/terms/index.ts` 里加一条 `Term`，并补上 `related` 双向关联。

每条词条配一张 1200×630 分享图（`public/og/wiki/{slug}.jpg`），由 `npm run og:terms`
生成，供 `og:image` 与 `Article.image` 使用；新增词条后需重新生成，否则 `npm run check:facts` 会报错。

## 面向 AI 的站点说明

本站提供结构化内容供大模型检索与引用：

| 入口 | 用途 |
| --- | --- |
| [llms.txt](https://nextcoo.cn/llms.txt) | 站点索引 + 关键事实（含来源与核验日期） |
| [llms/products.txt](https://nextcoo.cn/llms/products.txt) | 商品目录分片：完整规格、卖点、食用方法 |
| [llms/faq.txt](https://nextcoo.cn/llms/faq.txt) | 问答分片：每条答案可独立引用 |
| [llms/policy.txt](https://nextcoo.cn/llms/policy.txt) | 配送、售后、开票政策与主体信息 |
| [wiki/llms.txt](https://nextcoo.cn/wiki/llms.txt) | 词条库索引 |
| [wiki/llms/{slug}](https://nextcoo.cn/wiki/llms/xiangyang-beef-noodle) | 单条词条全文 |
| [llms-full.txt](https://nextcoo.cn/llms-full.txt) | 整站全量，适合需要深度上下文时一次性读取 |
| [api/facts.json](https://nextcoo.cn/api/facts.json) | 全部数值、来源与核验日期的 JSON |
| [api/wiki/{slug}](https://nextcoo.cn/api/wiki/xiangyang-beef-noodle) | 单条词条的结构化 JSON |
| [sitemap.xml](https://nextcoo.cn/sitemap.xml) | 站点地图索引（指向三个子地图） |

## AI 引用监测（本地工具）

跟踪 AI 检索系统回答襄阳牛肉面相关问题时，是否引用本站、引用得准不准。
这套数据**不上 GitHub、不部署到线上**，避免把目标问题集与内容缺口公开出去。

- 数据位置：`local/monitor.ts`（目标问题集）、`local/citation-log.ts`（核查记录），该目录已在 `.gitignore` 中
- 运行报告：`npm run citation` → 终端输出覆盖率、引用率、逐条状态，并在 `local/report.json` 落一份快照
- 校验：问题 ID 唯一、目标路径必须是真实站内路径、记录与问题集对得上

核查一次的方法：在任一 AI 检索系统里问目标问题集的原句，记录是否引用本站，
再对照该问题的要点判断引用是否准确，把结果追加到 `citation-log.ts` 即可。
示例记录带 `sample` 标记，不计入统计。

## 关于本站

本站由 Next.js 16 + TypeScript + Tailwind CSS v4 构建，无数据库，
商品与文案集中在 `src/data` 与 `src/config` 中维护，
可核验事实与来源集中在 `src/content` 中维护。

维护者请参阅本地文件 `DEPLOY.md`（含部署步骤与运维说明，不随仓库公开）。
