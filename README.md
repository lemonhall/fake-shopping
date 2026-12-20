# Fake Shopping

低成本 fake 电商网站。它用 Cloudflare Pages、Pages Functions 和 D1 提供一个完整但不接真实支付的购物流程。

## Stack

- Vite + React + TypeScript
- Cloudflare Pages
- Cloudflare Pages Functions
- Cloudflare D1
- Vitest + Playwright

## Local Setup

```powershell
npm install
npm run test
npm run build
```

本机已安装 Cloudflare CLI 时，可以创建 D1：

```powershell
wrangler d1 create fake-shopping-db
```

把命令返回的 `database_id` 写入 `wrangler.jsonc` 的 `d1_databases[0].database_id`。

本地 migration：

```powershell
npm run db:migrate:local
```

启动 Cloudflare Pages dev：

```powershell
npm run build
npm run cf:dev
```

打开：

- `http://127.0.0.1:8788`

## Tests

```powershell
npm run test
npm run build
```

E2E 需要先启动 `npm run cf:dev`：

```powershell
npm run test:e2e
```

Playwright 默认使用系统 Chrome，不需要下载 bundled browser。

## Deployment

Cloudflare Pages:

- Project name: `fake-shopping`
- Build command: `npm run build`
- Build output directory: `dist`
- D1 binding: `DB`
- Custom domain: `fake-shopping.lemonhall.me`

远程 D1 migration：

```powershell
npm run db:migrate:remote
```

这个项目不依赖 Supabase、Vercel、邮件服务、真实支付、cron 或 R2。

---

> **License notice (2026-12-20):** this repository is licensed under the **MIT + NO CLAUDE License (MITNC-1.0)** — see [LICENSE](LICENSE). It supersedes earlier license statements in this README. Third-party components keep their original licenses. Upstream license: https://github.com/the-shop/mitnc
