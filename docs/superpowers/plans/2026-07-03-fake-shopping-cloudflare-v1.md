# Fake Shopping Cloudflare v1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a low-cost fake marketplace where a real logged-in user can browse products, use a cart, fake-pay an order, and view fake shipment progress.

**Architecture:** A Vite React static app is deployed on Cloudflare Pages. Cloudflare Pages Functions expose same-origin `/api/*` endpoints and use a D1 binding named `DB`. Business rules live in pure TypeScript modules so unit tests can run before API/UI wiring.

**Tech Stack:** Vite, React, TypeScript, Vitest, Playwright, Cloudflare Pages Functions, Wrangler, Cloudflare D1, plain CSS.

---

## Source Spec

- `docs/superpowers/specs/2026-07-03-fake-shopping-cloudflare-design.md`

## File Structure

- Create `package.json`: npm scripts and dependencies.
- Create `vite.config.ts`: Vite + Vitest config.
- Create `tsconfig.json`: strict TypeScript config.
- Create `wrangler.jsonc`: Cloudflare Pages/D1 binding config.
- Create `.gitignore`: dependency, build, Wrangler local state, and test output ignores.
- Create `migrations/0001_initial_schema.sql`: D1 schema and indexes.
- Create `migrations/0002_seed_catalog.sql`: 12 categories and 144 products.
- Create `src/domain/money.ts`: integer-cent price math.
- Create `src/domain/cart.ts`: cart quantity normalization and totals.
- Create `src/domain/orders.ts`: order and payment state machines.
- Create `src/domain/shipments.ts`: lazy shipment timeline generation.
- Create `src/domain/auth.ts`: PBKDF2 hashing and token hashing.
- Create `src/lib/http.ts`: JSON response helpers and cookie helpers.
- Create `src/lib/d1.ts`: small D1 prepared statement helpers.
- Create `src/lib/session.ts`: current-user lookup from HttpOnly cookie.
- Create `functions/api/*.ts`: Pages Functions API endpoints.
- Create `src/app/*.tsx`: React routes and page components.
- Create `src/app/styles.css`: global marketplace UI styles.
- Create `src/main.tsx`: browser entry.
- Create `index.html`: Vite shell.
- Create `tests/unit/*.test.ts`: domain tests.
- Create `tests/api/*.test.ts`: API handler tests with fake D1 adapter.
- Create `tests/e2e/fake-shopping.spec.ts`: northstar user flow.
- Create `playwright.config.ts`: Playwright uses system Chrome.
- Create `README.md`: local dev and deployment instructions.

## Task 1: Workspace Scaffold

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `.gitignore`
- Create: `wrangler.jsonc`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/app/App.tsx`
- Create: `src/app/styles.css`

- [ ] **Step 1: Create package scripts and dependencies**

Use `npm init` only if `package.json` does not exist. Then create the final scripts:

```json
{
  "name": "fake-shopping",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1 --port 5173",
    "build": "vite build",
    "preview": "vite preview --host 127.0.0.1 --port 4173",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "cf:dev": "wrangler pages dev dist --compatibility-date=2026-07-03",
    "db:migrate:local": "wrangler d1 migrations apply fake-shopping-db --local",
    "db:migrate:remote": "wrangler d1 migrations apply fake-shopping-db --remote"
  },
  "dependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "@cloudflare/workers-types": "^4.20260703.0",
    "@playwright/test": "^1.53.0",
    "@types/node": "^24.0.0",
    "@types/react": "^19.2.0",
    "@types/react-dom": "^19.2.0",
    "typescript": "^5.9.0",
    "vitest": "^4.1.0",
    "wrangler": "^4.20.0"
  }
}
```

- [ ] **Step 2: Install dependencies**

Run:

```powershell
npm install
```

Expected: exit code 0 and `package-lock.json` created.

- [ ] **Step 3: Add minimal app shell**

`src/app/App.tsx`:

```tsx
import "./styles.css";

export function App() {
  return (
    <main className="app-shell">
      <h1>Fake Shopping</h1>
      <p>All categories. All fake. Almost too convenient.</p>
    </main>
  );
}
```

`src/main.tsx`:

```tsx
import { createRoot } from "react-dom/client";
import { App } from "./app/App";

createRoot(document.getElementById("root")!).render(<App />);
```

- [ ] **Step 4: Verify scaffold**

Run:

```powershell
npm run build
```

Expected: exit code 0 and `dist/` created.

- [ ] **Step 5: Commit**

```powershell
git add package.json package-lock.json vite.config.ts tsconfig.json .gitignore wrangler.jsonc index.html src
git commit -m "v1: chore: scaffold cloudflare react app"
```

## Task 2: Domain Logic

**Files:**
- Create: `src/domain/money.ts`
- Create: `src/domain/cart.ts`
- Create: `src/domain/orders.ts`
- Create: `src/domain/shipments.ts`
- Create: `src/domain/auth.ts`
- Test: `tests/unit/money.test.ts`
- Test: `tests/unit/cart.test.ts`
- Test: `tests/unit/orders.test.ts`
- Test: `tests/unit/shipments.test.ts`
- Test: `tests/unit/auth.test.ts`

- [ ] **Step 1: Write failing money tests**

`tests/unit/money.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { formatCny, sumLineItems } from "../../src/domain/money";

describe("money", () => {
  it("formats integer cents as CNY", () => {
    expect(formatCny(129900)).toBe("¥1,299.00");
  });

  it("sums line items using integer cents", () => {
    expect(sumLineItems([{ unitPriceCents: 1999, quantity: 2 }, { unitPriceCents: 300, quantity: 3 }])).toBe(4898);
  });
});
```

Run:

```powershell
npm run test -- tests/unit/money.test.ts
```

Expected: FAIL because `src/domain/money.ts` does not exist.

- [ ] **Step 2: Implement money helpers**

`src/domain/money.ts`:

```ts
export type LineItemPrice = { unitPriceCents: number; quantity: number };

export function sumLineItems(items: LineItemPrice[]): number {
  return items.reduce((total, item) => total + item.unitPriceCents * item.quantity, 0);
}

export function formatCny(cents: number): string {
  return new Intl.NumberFormat("zh-CN", { style: "currency", currency: "CNY" }).format(cents / 100);
}
```

- [ ] **Step 3: Repeat red-green for cart, orders, shipments, auth**

Required tested APIs:

```ts
normalizeQuantity(input: number): number
calculateCartTotals(items: Array<{ unitPriceCents: number; quantity: number }>): { subtotalCents: number; shippingCents: number; totalCents: number }
transitionOrderStatus(current: OrderStatus, event: OrderEvent): OrderStatus
transitionPaymentStatus(current: PaymentStatus, event: PaymentEvent): PaymentStatus
generateShipmentTimeline(input: { paidAtIso: string; nowIso: string; orderNo: string }): ShipmentTimeline
hashPassword(password: string, salt: string): Promise<string>
verifyPassword(password: string, salt: string, hash: string): Promise<boolean>
hashToken(token: string): Promise<string>
```

Each test file must first fail because the target module or export is missing, then pass after implementation.

- [ ] **Step 4: Verify domain suite**

Run:

```powershell
npm run test -- tests/unit
```

Expected: all unit tests PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/domain tests/unit
git commit -m "v1: feat: add commerce domain logic"
```

## Task 3: D1 Schema and Seed Data

**Files:**
- Create: `migrations/0001_initial_schema.sql`
- Create: `migrations/0002_seed_catalog.sql`
- Create: `tests/unit/migration-contract.test.ts`

- [ ] **Step 1: Write failing migration contract test**

`tests/unit/migration-contract.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("D1 migrations", () => {
  it("creates required commerce tables", () => {
    const sql = readFileSync("migrations/0001_initial_schema.sql", "utf8");
    for (const table of ["users", "sessions", "categories", "products", "cart_items", "orders", "order_items", "payments", "shipments", "shipment_events"]) {
      expect(sql).toContain(`CREATE TABLE IF NOT EXISTS ${table}`);
    }
  });

  it("seeds a broad fake marketplace catalog", () => {
    const sql = readFileSync("migrations/0002_seed_catalog.sql", "utf8");
    expect((sql.match(/INSERT INTO categories/g) ?? []).length).toBeGreaterThanOrEqual(1);
    expect((sql.match(/INSERT INTO products/g) ?? []).length).toBeGreaterThanOrEqual(1);
    expect((sql.match(/prod-/g) ?? []).length).toBeGreaterThanOrEqual(144);
  });
});
```

Run:

```powershell
npm run test -- tests/unit/migration-contract.test.ts
```

Expected: FAIL because migration files do not exist.

- [ ] **Step 2: Add schema migration**

Create the tables from the design spec with `TEXT` timestamps, integer cents, foreign-key indexes, unique indexes for `users.email`, `products.slug`, `cart_items(user_id, product_id)`, `orders.order_no`, `payments.order_id`, and `shipments.tracking_no`.

- [ ] **Step 3: Add seed migration**

Seed exactly 12 top-level categories and at least 144 active products. Product IDs use `prod-<category>-<number>`. Use placeholder image URLs or local `/placeholder.svg` consistently.

- [ ] **Step 4: Verify migration contract**

Run:

```powershell
npm run test -- tests/unit/migration-contract.test.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add migrations tests/unit/migration-contract.test.ts
git commit -m "v1: feat: add d1 schema and catalog seed"
```

## Task 4: API Foundation and Auth

**Files:**
- Create: `src/lib/http.ts`
- Create: `src/lib/session.ts`
- Create: `functions/api/auth/register.ts`
- Create: `functions/api/auth/login.ts`
- Create: `functions/api/auth/logout.ts`
- Create: `functions/api/me.ts`
- Test: `tests/api/auth.test.ts`

- [ ] **Step 1: Write failing auth API tests**

Test cases:

```ts
registerUser({ email: "lemon@example.com", password: "secret123", displayName: "柠檬叔" }) returns 201
registerUser with duplicate email returns 409
loginUser with wrong password returns 401
loginUser with correct password sets an HttpOnly session cookie
getCurrentUser with a valid session returns the user profile
logout deletes the session and clears the cookie
```

Run:

```powershell
npm run test -- tests/api/auth.test.ts
```

Expected: FAIL because handlers do not exist.

- [ ] **Step 2: Implement auth handlers**

Use Pages Functions `onRequestPost` / `onRequestGet`. Validate JSON body explicitly. Use PBKDF2 helpers from `src/domain/auth.ts`. Store session token hash, not raw token. Return the JSON envelope from the spec.

- [ ] **Step 3: Verify auth API**

Run:

```powershell
npm run test -- tests/api/auth.test.ts
```

Expected: PASS.

- [ ] **Step 4: Commit**

```powershell
git add src/lib functions/api/auth functions/api/me.ts tests/api/auth.test.ts
git commit -m "v1: feat: add self-hosted auth api"
```

## Task 5: Catalog, Cart, Checkout, Payment, Orders APIs

**Files:**
- Create: `functions/api/categories.ts`
- Create: `functions/api/products/index.ts`
- Create: `functions/api/products/[slug].ts`
- Create: `functions/api/cart/index.ts`
- Create: `functions/api/cart/items.ts`
- Create: `functions/api/checkout.ts`
- Create: `functions/api/payments/[paymentId]/confirm.ts`
- Create: `functions/api/payments/[paymentId]/fail.ts`
- Create: `functions/api/orders/index.ts`
- Create: `functions/api/orders/[orderId].ts`
- Test: `tests/api/commerce-flow.test.ts`

- [ ] **Step 1: Write failing commerce API test**

The test should simulate one user with fake D1:

```text
login -> list products -> add product to cart -> checkout -> confirm fake payment -> read order detail
```

Required assertions:

```text
anonymous checkout returns 401
cart total equals selected product snapshot
checkout creates order_items and payments
payment confirm changes order to paid
order detail includes shipment timeline
```

Run:

```powershell
npm run test -- tests/api/commerce-flow.test.ts
```

Expected: FAIL because handlers do not exist.

- [ ] **Step 2: Implement catalog and cart APIs**

Use prepared statements with `bind()`. Pagination defaults to page 1 and page size 24. Cart quantity must use `normalizeQuantity`.

- [ ] **Step 3: Implement checkout and payment APIs**

Checkout requires a valid session and a non-empty cart. It creates order, order items, and a `created` fake payment row in one logical operation. Confirming payment sets payment `paid`, order `paid`, and creates a shipment if missing.

- [ ] **Step 4: Implement orders API**

Orders list only current user orders. Order detail includes items, payment, shipment, and generated shipment events.

- [ ] **Step 5: Verify commerce APIs**

Run:

```powershell
npm run test -- tests/api/commerce-flow.test.ts
```

Expected: PASS.

- [ ] **Step 6: Commit**

```powershell
git add functions/api tests/api src/lib src/domain
git commit -m "v1: feat: add fake commerce api flow"
```

## Task 6: React Storefront

**Files:**
- Modify: `src/app/App.tsx`
- Create: `src/app/api-client.ts`
- Create: `src/app/routes.tsx`
- Create: `src/app/components/Header.tsx`
- Create: `src/app/components/ProductGrid.tsx`
- Create: `src/app/pages/HomePage.tsx`
- Create: `src/app/pages/CategoryPage.tsx`
- Create: `src/app/pages/ProductPage.tsx`
- Create: `src/app/pages/LoginPage.tsx`
- Create: `src/app/pages/RegisterPage.tsx`
- Create: `src/app/pages/CartPage.tsx`
- Create: `src/app/pages/CheckoutPage.tsx`
- Create: `src/app/pages/OrdersPage.tsx`
- Create: `src/app/pages/OrderDetailPage.tsx`
- Modify: `src/app/styles.css`
- Test: `tests/unit/routes.test.ts`

- [ ] **Step 1: Write failing route test**

`tests/unit/routes.test.ts` verifies route matching for `/`, `/category/electronics`, `/product/prod-electronics-001`, `/cart`, `/checkout`, `/orders`, and `/orders/order_123`.

Run:

```powershell
npm run test -- tests/unit/routes.test.ts
```

Expected: FAIL because `src/app/routes.tsx` does not exist.

- [ ] **Step 2: Implement route matching and API client**

Keep routing dependency-free using `window.location.pathname` and `history.pushState`. API client wraps `fetch` and unwraps JSON envelopes.

- [ ] **Step 3: Implement pages**

Homepage and category pages must show dense marketplace content. Product detail must expose add-to-cart. Cart and checkout must require login. Orders pages must show shipment progress.

- [ ] **Step 4: Verify frontend build**

Run:

```powershell
npm run test -- tests/unit/routes.test.ts
npm run build
```

Expected: both commands PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/app tests/unit/routes.test.ts
git commit -m "v1: feat: add fake marketplace storefront"
```

## Task 7: E2E and Deployment Readiness

**Files:**
- Create: `playwright.config.ts`
- Create: `tests/e2e/fake-shopping.spec.ts`
- Create: `README.md`
- Modify: `wrangler.jsonc`

- [ ] **Step 1: Write failing E2E test**

`tests/e2e/fake-shopping.spec.ts`:

```ts
import { expect, test } from "@playwright/test";

test("registered user can fake-buy a product and view shipment", async ({ page }) => {
  const email = `lemon-${Date.now()}@example.com`;
  await page.goto("/");
  await page.getByRole("link", { name: "注册" }).click();
  await page.getByLabel("邮箱").fill(email);
  await page.getByLabel("昵称").fill("柠檬叔");
  await page.getByLabel("密码").fill("secret123");
  await page.getByRole("button", { name: "创建账号" }).click();
  await expect(page.getByText("柠檬叔")).toBeVisible();
  await page.getByRole("searchbox").fill("耳机");
  await page.getByRole("button", { name: "搜索" }).click();
  await page.getByRole("link", { name: /耳机/ }).first().click();
  await page.getByRole("button", { name: "加入购物车" }).click();
  await page.getByRole("link", { name: "购物车" }).click();
  await page.getByRole("button", { name: "去结算" }).click();
  await page.getByLabel("收货地址").fill("西安市雁塔区 fake 路 1 号");
  await page.getByRole("button", { name: "提交订单" }).click();
  await page.getByRole("button", { name: "确认假支付" }).click();
  await expect(page.getByText("支付成功")).toBeVisible();
  await page.getByRole("link", { name: "查看订单" }).click();
  await expect(page.getByText("物流轨迹")).toBeVisible();
});
```

Run:

```powershell
npm run test:e2e
```

Expected: FAIL until the full app and local Cloudflare dev server are wired.

- [ ] **Step 2: Configure Playwright**

Use system Chrome:

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  use: {
    baseURL: "http://127.0.0.1:8788",
    channel: "chrome",
    trace: "on-first-retry"
  },
  projects: [{ name: "chrome", use: { ...devices["Desktop Chrome"] } }]
});
```

- [ ] **Step 3: Verify full suite**

Run:

```powershell
npm run test
npm run build
npm run test:e2e
```

Expected: all PASS with local Cloudflare Pages dev running against local D1.

- [ ] **Step 4: Document Cloudflare setup**

README must include:

```powershell
wrangler d1 create fake-shopping-db
# Copy the returned database_id into wrangler.jsonc under d1_databases[0].database_id.
npm run db:migrate:local
npm run build
npm run cf:dev
```

And remote deploy notes:

```powershell
npm run db:migrate:remote
```

- [ ] **Step 5: Commit**

```powershell
git add playwright.config.ts tests/e2e README.md wrangler.jsonc package.json package-lock.json
git commit -m "v1: test: add northstar e2e and deployment docs"
```

## Final Verification

Run:

```powershell
npm run test
npm run build
```

Then start local Cloudflare Pages dev:

```powershell
npm run build
npm run cf:dev
```

In a second shell:

```powershell
npm run test:e2e
```

Expected:

- Unit and API tests PASS.
- Build exits 0.
- E2E northstar PASS.
- The site is available at `http://127.0.0.1:8788`.

## Completion Criteria

- All tasks are committed locally.
- `git status --short` is clean except for intentionally ignored local state.
- No Supabase, Vercel, email provider, real payment provider, cron, or R2 dependency is introduced.
- D1 migrations define all schema and seed data required for v1.
- The full fake commerce flow works through UI and API.
