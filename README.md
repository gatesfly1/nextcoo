# 襄味牛面 · 襄阳牛肉面代购站

Next.js 16 + TypeScript + Tailwind v4 的电商展示站，兼顾 SEO 与 GEO（面向 AI 检索的结构化内容）。

## 技术栈

- Next.js 16.5.3（App Router，Turbopack）
- React 19
- Tailwind CSS v4
- 无数据库，商品与配置集中在 `src/data` 与 `src/config`

## 目录结构

```
src/
├── app/                # 路由与页面（App Router）
│   ├── page.tsx        # 首页
│   ├── products/       # 商品列表与详情
│   ├── checkout/       # 下单方式页（内容页，不含表单）
│   ├── api/orders/     # 下单接口（仅生成订单号，不落库）
│   ├── api/health/     # 健康检查
│   └── llms.txt/ llms-full.txt/   # 面向 AI 的站点说明
├── components/         # 组件（Header/Footer/购物车/下单小票等）
├── config/site.ts      # 全站配置：品牌、联系方式、地址、备案、商品入口
├── data/               # 商品、FAQ、GEO 词条等数据
└── components/shareCardCss.ts   # 下单小票样式（字面量 CSS，供 PNG 导出）

部署相关文件：

```
wrangler.jsonc         # Cloudflare Workers 部署配置
open-next.config.ts    # OpenNext 适配器配置
public/_headers        # Cloudflare 静态资源缓存头
```

## 内容维护

日常改动集中在两处，无需碰组件：

| 要改什么 | 改哪里 |
| --- | --- |
| 品牌名、微信号、电话、地址、主体、域名 | `src/config/site.ts` |
| 商品、价格、规格、净含量、库存 | `src/data/products.ts` |
| 常见问题 | `src/data/faq.ts` |
| 品类对比、词条定义、关键事实 | `src/data/geo.ts` |

改完执行 `npm run build` 重新构建即可生效。

## 下单流程

不设表单。访客选商品 → 点「立即购买」→ 生成一张 9:16 竖版收银小票（含商品清单、合计、订单编号与客服微信二维码）→ 保存 PNG 发给客服微信 → 客服确认地址与运费 → 付款。

小票 PNG 导出在浏览器端完成（DOM 克隆进 SVG foreignObject 再光栅化），不依赖第三方库；导出时用 `data:` URL 承载 SVG，避免 canvas 被污染。

## 本地开发

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint
npm run build && npm start
```

辅助脚本：

```bash
npm run og           # 重新生成 public/og-image.png
npm run check:syntax # 语法自检
node scripts/make-icons.mjs   # 重新生成 favicon / icon 系列
```

## 部署

有两个可选目标：Cloudflare Workers（免费额度内，推荐）与自有服务器（宝塔 / 1Panel）。

### 方案 A：Cloudflare Workers（推荐，免费）

Cloudflare Workers 免费版每月 10 万次请求，Worker 体积上限 3 MiB（gzip）。
本站实测 gzip 后 **1.11 MiB**，在免费额度内。

#### 1. 准备

- 一个 Cloudflare 账号
- 域名添加到 Cloudflare 并由 Cloudflare 托管 DNS（未买域名也能先用 `*.workers.dev` 子域上线）

#### 2. 安装并登录

```bash
npm install
npx wrangler login
```

#### 3. 配置域名（重要）

改 [src/config/site.ts](src/config/site.ts) 的 `site.url` 为正式域名，它会影响 canonical、sitemap、JSON-LD 与 OG 分享链接。

然后在 Cloudflare 控制台 **Workers & Pages → 创建 → 从 Hello World 开始**，或直接用本项目的 Worker 名 `xiangwei-noodle`：

- Workers → `xiangwei-noodle` → Settings → Domains → Add Custom Domain，填入你的域名
- 完成后打开 [wrangler.jsonc](wrangler.jsonc)，把 `routes` 段的注释去掉并填好域名

#### 4. 部署

##### 方式一：本地推（最快）

```bash
npm install
npx wrangler login
npm run cf:deploy
```

该命令会以 `CF_DEPLOY=1` 构建（关闭 `next/image` 的图片优化 API，直接输出已压缩好的 webp/png），
再执行 `opennextjs-cloudflare build` 与 `wrangler deploy`。

本地预览 Worker 运行时：

```bash
npm run cf:preview    # 默认 http://localhost:8788
```

##### 方式二：GitHub 自动构建（推荐，后续改代码自动部署）

仓库已推送到 GitHub 后，在 Cloudflare 控制台：

**Workers & Pages → Create → Import a repository → 选 `gatesfly1/nextcoo` → 点 "Create application"**

在 "Set up your application" 表单里这样填：

| 字段 | 填写内容 | 说明 |
| --- | --- | --- |
| Project name | `xiangwei-noodle` | **必须与 [wrangler.jsonc](wrangler.jsonc) 的 `name` 一致**，不一致会导致构建失败 |
| Build command | `npm run cf:build` | 生成 `.open-next/` 产物 |
| Deploy command | `npx opennextjs-cloudflare deploy` | 构建并部署（也可填 `npx wrangler deploy`，此时必须确保 Build command 已执行成功） |
| Preview command | `npx opennextjs-cloudflare preview` | PR 的预览部署 |
| Root directory | 留空 | 仓库根目录即项目根目录 |
| Build output directory | 留空 | Workers Builds 会自动处理 |

其他设置：

- **Node 版本**：构建镜像默认 Node 24，本项目要求 ≥ 20.9，无需设置；如需固定可加环境变量 `NODE_VERSION=22`
- **环境变量**：部署本身不需要。只有跑 `npm run og` 生图脚本才需要 `MINIMAX_API_KEY`
- **启用 Preview builds**：建议开启，每个 PR 会生成独立预览 URL

配置好后，每次推送 `master` 分支都会自动重新构建部署。

##### 方式三：绑定自定义域名

Workers → `xiangwei-noodle` → Settings → Domains → Add Custom Domain，填入你的域名。

完成后打开 [wrangler.jsonc](wrangler.jsonc)，把 `routes` 段的注释去掉并填好域名，
这样后续 GitHub 自动构建才会带上自定义域路由（否则只有 `*.workers.dev` 地址可用）。

#### 5. 验证

- 打开站点，检查首页、商品详情页、`/checkout` 的二维码
- `/api/health` 返回 `{"ok":true,...}`
- `/sitemap.xml`、`/robots.txt`、`/llms.txt` 正常

#### 费用与限制

| 项目 | 免费额度 | 本站用量 |
| --- | --- | --- |
| Worker 请求 | 10 万次/天 | 视访问量 |
| Worker 体积 | 3 MiB（gzip） | 1.11 MiB |
| 静态资源 | 无限 | 约 5 MB 图片 |
| 图片优化 | 需付费的 Cloudflare Images | 已关闭，原图输出 |

免费版注意：CPU 时间限制 10 ms/请求（免费版默认 30 s 墙钟时间）。本站绝大多数页面是预渲染的静态页，
只有 `/search`、`/api/orders`、`/api/health`、`/llms.txt` 是动态渲染，正常访问不会超限。

### 方案 B：自有服务器（宝塔 / 1Panel）

#### 1. 环境要求

- Node.js 20 或更高
- Nginx（面板自带）
- 已解析到服务器的域名 + HTTPS 证书

#### 2. 上传与构建

在面板中新建「Node 项目」或上传源码到 `/www/wwwroot/xiangwei-noodle`，然后执行：

```bash
cd /www/wwwroot/xiangwei-noodle
npm ci
npm run build
```

构建产物已配置 `output: "standalone"`，可直接用轻量的独立服务器运行：

```bash
cd .next/standalone
cp -r ../public ./
cp -r ../.next/static ./.next/
PORT=3000 HOSTNAME=127.0.0.1 node server.js
```

用 pm2 常驻：

```bash
pm2 start server.js --name xiangwei-noodle --cwd /www/wwwroot/xiangwei-noodle/.next/standalone
pm2 save && pm2 startup
```

#### 3. 反向代理

面板「网站 → 反向代理」指向 `http://127.0.0.1:3000`，然后在「SSL」中申请 Let's Encrypt 证书并开启强制 HTTPS。

建议在 Nginx 追加：

```nginx
client_max_body_size 10m;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_set_header Host $host;
```

#### 4. 上线前必做（两个方案通用）

1. **改域名**：`src/config/site.ts` 的 `site.url` 改成正式域名（影响 canonical / sitemap / JSON-LD / OG 分享链接），改完重新构建。
2. **改联系方式**：同文件的 `contact` 段（微信号、电话、客服时间）。
3. **改商品数据**：`src/data/products.ts`（价格、规格、净含量、库存）。
4. **重新部署**：Cloudflare 跑 `npm run cf:deploy`；服务器跑 `npm run build` 后 `pm2 restart xiangwei-noodle`。
5. **验证**：访问 `/api/health` 返回 `{"ok":true,...}`；访问 `/sitemap.xml`、`/robots.txt`、`/llms.txt` 正常。

### 运营提醒

- 微信/电话等文案改完后，务必同步 `llms.txt` 与 `llms-full.txt`（它们从 `site.ts` 读取配置，一般会自动同步；FAQ 与对比表在 `src/data` 中单独维护）。
- 商品上架/下架：直接在 `src/data/products.ts` 删除或调整条目后重新构建。
- `/api/orders` 当前只生成订单号、不落库。真实订单记录需要接数据库或 CRM 时，替换该路由中 `validateOrder` 之后的逻辑即可，前端已按当前响应结构编写。

## 已知限制

- 购物车数据保存在浏览器 localStorage，清除浏览器数据即丢失。
- 没有后台管理系统，商品与文案需改代码后重新构建。
