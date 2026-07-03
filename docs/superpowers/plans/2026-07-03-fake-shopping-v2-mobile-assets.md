# Fake Shopping v2 Mobile Assets Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve mobile usability and replace placeholder product images with repo-owned SVG product illustrations.

**Architecture:** Keep the v1 React/Pages/D1 architecture. Change only seed data, static assets, CSS, and focused tests.

**Tech Stack:** Vite, React, TypeScript, Vitest, Playwright, Cloudflare Pages, D1, plain CSS, SVG assets.

---

## Task 1: Asset Contract Tests

**Files:**
- Create: `tests/unit/asset-contract.test.ts`

- [ ] Write tests that read `migrations/0002_seed_catalog.sql`, assert `/placeholder.svg` is absent, extract `/assets/products/*.svg` references, and assert each file exists under `public/assets/products`.
- [ ] Run `npm run test -- tests/unit/asset-contract.test.ts` and confirm it fails before assets/seed are changed.

## Task 2: Product SVG Assets

**Files:**
- Create: `public/assets/products/*.svg`
- Modify: `migrations/0002_seed_catalog.sql`

- [ ] Add 12 category-specific SVG product illustrations.
- [ ] Replace all `/placeholder.svg` seed references with category-specific asset paths.
- [ ] Run asset contract test and confirm it passes.

## Task 3: Mobile CSS

**Files:**
- Modify: `src/app/styles.css`
- Create: `tests/unit/mobile-css-contract.test.ts`

- [ ] Add a CSS contract test checking for `@media (max-width: 720px)`, `@media (max-width: 480px)`, two-column mobile product grid, and wrapped header rules.
- [ ] Run the test and confirm it fails before CSS updates.
- [ ] Update CSS for mobile header, chips, cards, product detail, cart rows, and tap targets.
- [ ] Run the CSS contract test and confirm it passes.

## Task 4: Product Copy

**Files:**
- Modify: `migrations/0002_seed_catalog.sql`
- Create: `tests/unit/product-copy-contract.test.ts`

- [ ] Add a test that rejects repeated generic phrases such as `fake flagship`, `fake marketplace`, and `placeholder`.
- [ ] Improve descriptions for electronics, home, clothing, beauty, books, toys, sports, food, office, pets, outdoor, and automotive.
- [ ] Run product copy test and confirm it passes.

## Task 5: Verification and Deploy

**Commands:**
- `npm run test`
- `npm run build`
- `npm run db:migrate:remote`
- `npx wrangler pages deploy dist --project-name fake-shopping --branch master --commit-dirty=true`

- [ ] Run full unit tests.
- [ ] Run build.
- [ ] Apply remote migration. It should report no pending migrations unless migration content changed in a way D1 tracks as already applied; if needed, create a new v2 migration instead of editing applied remote migration.
- [ ] Deploy to Cloudflare Pages.
- [ ] Verify `https://fake-shopping.pages.dev/api/products` returns products with `/assets/products/` image URLs.

