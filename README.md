# 九天华章 · 企业官网

> 于数字时代，谱写创新华章。

九天华章官网的一次完整重构。以「宣纸、玄墨、朱砂、鎏金」为色彩基底，用现代前端工程呈现东方审美与科技感的平衡。

## 技术栈

| 能力 | 技术 |
| --- | --- |
| 框架 | Astro 7（静态输出、Islands 架构） |
| 语言 | TypeScript |
| 样式 | Tailwind CSS 4 |
| React 交互 | shadcn/ui 风格组件 + Radix UI |
| 动效 | Motion（React 动效 + Canvas 粒子） |
| 图标 | Lucide |
| 内容 | Markdown / MDX 内容集合 |
| SEO | astro-seo + @astrojs/sitemap + JSON-LD |

## 快速开始

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # 输出到 dist/
npm run preview   # 预览构建产物
npm run check     # Astro / TypeScript 类型检查
```

> 首次运行如果遇到 Astro 遥测写入权限问题，可设置环境变量 `ASTRO_TELEMETRY_DISABLED=1`。

## 目录结构

```
src/
├─ components/
│  ├─ ui/                 # shadcn/ui 风格 React 组件
│  ├─ react/              # 客户端岛屿（导航、筛选、粒子等）
│  ├─ Header.astro        # 页头（支持深色首屏）
│  ├─ Footer.astro
│  ├─ CaseVisual.tsx      # 案例视觉（五套主题）
│  └─ ...
├─ content/
│  ├─ projects/           # 项目案例 MDX
│  └─ insights/           # 行业洞察 MDX
├─ layouts/BaseLayout.astro
├─ pages/                 # 首页 / 关于 / 服务 / 案例 / 洞察 / 联系 / 404
├─ styles/global.css      # 设计令牌、字体、动效与案例视觉样式
└─ lib/                   # 站点配置、内容数据、工具函数
```

## 内容维护

### 新增项目案例

在 `src/content/projects/` 新建 `.mdx` 文件，Frontmatter 结构如下：

```yaml
---
title: 项目名称
category: 智慧文旅
categoryKey: culture      # culture | finance | education | agriculture
year: 2026
client: 客户名称
duration: 6个月           # 可选
summary: 一句话摘要
featured: false           # 是否在首页精选
theme: museum             # museum | finance | education | wallet | agriculture
tech: [Astro, TypeScript]
challenge: 挑战描述
solution: 解决方案
results:
  - metric: 指标名称
    value: 95%
    desc: 指标说明
highlights: [亮点一, 亮点二]
testimonial: 客户评价      # 可选
---
```

正文使用 MDX，会渲染在案例详情页的「项目手记」区域。

### 新增行业洞察

在 `src/content/insights/` 新建 `.mdx` 文件：

```yaml
---
title: 文章标题
category: 产品设计
date: 2026-06-18
summary: 摘要
readingTime: 6 分钟
---
```

## 设计说明

- **色彩**：宣纸 `#f5f0e6`、玄墨 `#141a1c`、朱砂 `#b93a2b`、鎏金 `#a07c4b`、青瓷 `#4c665b`。
- **字体**：标题使用 Noto Serif SC / 宋体栈，正文使用 Noto Sans SC Variable，拉丁字符使用 Inter Variable。
- **版式**：12 列网格、大量留白、细线分隔、印章与竖排文字点缀。
- **动效**：滚动显现、跑马灯、卡片悬停、Canvas 星点场；遵循 `prefers-reduced-motion`。
- **深色页头**：案例详情页首屏为深色，页头会自动切换为浅色文字；滚动后恢复宣纸底。

## 部署

项目为纯静态输出（构建产物在 `dist/`），仓库已内置 Cloudflare Workers 静态资源配置 `wrangler.jsonc`。

### Cloudflare Workers

1. 在 Cloudflare 控制台创建 Worker，名称与 `wrangler.jsonc` 中的 `name`（默认 `jiutian-huazhang`）保持一致。
2. 在该 Worker 的 **Settings → Build** 中连接 Git 仓库，构建配置：
   - 构建命令：`npm run build`
   - 部署命令：`npx wrangler deploy`
3. 推送代码后自动构建并部署。

`wrangler.jsonc` 声明了 `assets.directory: ./dist`，404 由 `dist/404.html` 承接；`public/_headers` 提供基础安全响应头与 `_astro/` 长缓存。

本地验证部署：

```bash
npm run build
npx wrangler@latest deploy
```

> 若控制台中的 Worker 名称与 `wrangler.jsonc` 不一致，请修改 `name` 字段；也可在部署命令中显式指定：`npx wrangler deploy --name <你的 Worker 名称>`。

### 其他静态托管

构建后将 `dist/` 上传至任意静态托管平台（Nginx、OSS、Vercel、Netlify 等）即可，无需 Worker 运行时。

> 部署前请确认 `astro.config.mjs` 中的 `site` 为正式域名，以便 sitemap 与 canonical 正确生成。

网站为纯静态展示站点，不设在线表单与后台。合作洽谈请通过邮箱 jiutianhuazhang@163.com 或微信 jiutianhuazhang 联系。