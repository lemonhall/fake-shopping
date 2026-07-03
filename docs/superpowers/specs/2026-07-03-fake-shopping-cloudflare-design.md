# Fake Shopping Cloudflare Design

## Context

柠檬叔要做一个玩笑性质的 fake 电商网站：视觉和流程要像真实全品类电商，但不追求真实商业闭环。项目当前目录 `E:\development\fake-shopping` 为空目录，不是 git 仓库。参考项目是上一级 `hsk_shop`，其价值主要在于电商链路、订单、支付、物流、测试和文档纪律，不直接复用其复杂 Supabase / Airwallex / 佣金体系。

## Decision

v1 采用全 Cloudflare 低成本方案：

- Frontend: Vite + React + TypeScript
- Hosting: Cloudflare Pages
- API runtime: Cloudflare Pages Functions
- Database: Cloudflare D1
- Auth: self-hosted email + password
- Session: HttpOnly cookie + D1 persisted session
- Payments: fake payment provider only
- Logistics: fake shipment timeline generated lazily
- Assets: static local placeholders or remote placeholder URLs; no required R2 dependency

This avoids Supabase usage, avoids Vercel-to-Worker cross-platform complexity, avoids email sending, avoids cron, and keeps the project inside Cloudflare free-tier-friendly primitives.

## Goals

- Let a user complete the full fake commerce flow:
  - register
  - log in
  - browse and search products
  - view product detail
  - add to cart
  - checkout
  - confirm fake payment
  - view order
  - view fake shipment progress
- Make the storefront feel like a broad marketplace with many categories.
- Keep operating cost near zero.
- Keep the architecture small enough for one repository and simple local development.
- Keep business logic testable outside UI and HTTP handlers.

## Non-Goals

- No real payment provider.
- No email verification or password reset email.
- No Supabase.
- No Vercel deployment for v1.
- No admin dashboard in v1.
- No R2 requirement in v1.
- No real inventory reservation, fraud, refunds, coupons, seller marketplace, recommendation engine, or distributed fulfillment.
- No cron-driven shipment progression.
- No production-grade security hardening beyond basic password hashing, HttpOnly sessions, input validation, and avoiding secret leakage.

## Product Scope

### Pages

- `/`: homepage with search, category rail, deal sections, and dense product feed.
- `/category/:slug`: category page with products and filters.
- `/product/:slug`: product detail page.
- `/cart`: cart page.
- `/login`: login form.
- `/register`: registration form.
- `/checkout`: address snapshot, order review, fake payment entry.
- `/orders`: user order list.
- `/orders/:orderId`: order detail, payment state, shipment timeline.

### Core Behaviors

- Anonymous users can browse catalog pages.
- Anonymous users cannot checkout.
- Registered users can keep a persisted cart.
- Cart item uniqueness is `(user_id, product_id)`.
- Checkout snapshots product title, price, quantity, and image so later product changes do not mutate past orders.
- Fake payment creates a payment row and can transition to `paid`, `failed`, or `canceled`.
- Paid orders expose a generated shipment with time-based events.
- Shipment events are generated or updated on read; no cron is needed.

## Architecture

```text
Cloudflare Pages
├─ Static React app
├─ Pages Functions API
│  ├─ auth handlers
│  ├─ catalog handlers
│  ├─ cart handlers
│  ├─ checkout/payment handlers
│  └─ order/shipment handlers
└─ D1 binding: DB
```

The React app calls same-origin `/api/*` endpoints. API handlers access D1 through the Cloudflare binding. Domain logic stays in pure TypeScript modules so tests can run without Cloudflare runtime where possible. D1 access uses raw prepared statements in v1 to avoid extra ORM dependencies.

## Project Layout

```text
fake-shopping/
├─ docs/
│  ├─ prd/
│  └─ plan/
├─ migrations/
├─ public/
├─ src/
│  ├─ app/
│  ├─ components/
│  ├─ domain/
│  ├─ functions/
│  ├─ lib/
│  └─ tests/
├─ wrangler.jsonc
├─ package.json
└─ vite.config.ts
```

## Data Model

### `users`

- `id`: text primary key
- `email`: text unique not null
- `display_name`: text not null
- `password_hash`: text not null
- `password_salt`: text not null
- `created_at`: text not null

### `sessions`

- `id`: text primary key
- `user_id`: text not null
- `token_hash`: text unique not null
- `expires_at`: text not null
- `created_at`: text not null

### `categories`

- `id`: text primary key
- `parent_id`: text nullable
- `slug`: text unique not null
- `name`: text not null
- `sort_order`: integer not null

### `products`

- `id`: text primary key
- `category_id`: text not null
- `slug`: text unique not null
- `title`: text not null
- `description`: text not null
- `price_cents`: integer not null
- `currency`: text not null default `CNY`
- `stock`: integer not null
- `rating`: real not null
- `review_count`: integer not null
- `image_url`: text not null
- `is_active`: integer not null default `1`
- `created_at`: text not null

### `cart_items`

- `id`: text primary key
- `user_id`: text not null
- `product_id`: text not null
- `quantity`: integer not null
- `created_at`: text not null
- `updated_at`: text not null

Unique index: `(user_id, product_id)`.

### `orders`

- `id`: text primary key
- `order_no`: text unique not null
- `user_id`: text not null
- `status`: text not null
- `subtotal_cents`: integer not null
- `shipping_cents`: integer not null
- `total_cents`: integer not null
- `currency`: text not null
- `shipping_address_json`: text not null
- `created_at`: text not null
- `paid_at`: text nullable
- `delivered_at`: text nullable

### `order_items`

- `id`: text primary key
- `order_id`: text not null
- `product_id`: text not null
- `product_title`: text not null
- `product_slug`: text not null
- `image_url`: text not null
- `unit_price_cents`: integer not null
- `quantity`: integer not null
- `line_total_cents`: integer not null

### `payments`

- `id`: text primary key
- `order_id`: text not null
- `provider`: text not null default `fake`
- `method`: text not null
- `status`: text not null
- `amount_cents`: integer not null
- `created_at`: text not null
- `confirmed_at`: text nullable

### `shipments`

- `id`: text primary key
- `order_id`: text unique not null
- `carrier_name`: text not null
- `tracking_no`: text unique not null
- `status`: text not null
- `created_at`: text not null
- `updated_at`: text not null

### `shipment_events`

- `id`: text primary key
- `shipment_id`: text not null
- `event_time`: text not null
- `status`: text not null
- `location`: text not null
- `message`: text not null

## API Contract

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/me`
- `GET /api/categories`
- `GET /api/products?category=&q=&page=`
- `GET /api/products/:slug`
- `GET /api/cart`
- `POST /api/cart/items`
- `PATCH /api/cart/items/:itemId`
- `DELETE /api/cart/items/:itemId`
- `POST /api/checkout`
- `POST /api/payments/:paymentId/confirm`
- `POST /api/payments/:paymentId/fail`
- `GET /api/orders`
- `GET /api/orders/:orderId`

API responses use JSON envelopes:

```json
{ "ok": true, "data": {} }
```

```json
{ "ok": false, "error": { "code": "validation_error", "message": "..." } }
```

## State Machines

### Order

```text
pending_payment -> paid -> shipping -> delivered
```

Allowed failure path:

```text
pending_payment -> canceled
```

### Payment

```text
created -> paid
created -> failed
created -> canceled
```

### Shipment

```text
created -> packed -> picked_up -> in_transit -> out_for_delivery -> delivered
```

Shipment progression is lazy. The order detail endpoint compares `paid_at` or shipment `created_at` with current time and ensures generated events exist up to the matching stage.

## Authentication Design

- Users register with email, display name, and password.
- Passwords are salted and hashed with Web Crypto PBKDF2.
- Successful login creates a random session token.
- Only the hash of the token is stored in D1.
- The raw token is set as an HttpOnly cookie.
- Logout deletes the session row and clears the cookie.
- v1 does not include password reset.

This is intentionally basic but avoids the two unacceptable shortcuts: plaintext passwords and bearer tokens exposed in URLs.

## Seed Catalog

Seed data should create enough breadth to feel like a marketplace:

- Electronics
- Home and kitchen
- Clothing
- Beauty
- Books
- Toys
- Sports
- Food
- Office
- Pet supplies
- Outdoor
- Automotive accessories

Each top-level category should have at least 12 products in v1 seed data. Product titles and descriptions should be fake but plausible. Prices use integer cents.

## Testing Strategy

### Unit Tests

- Price calculation and totals.
- Order state transitions.
- Payment state transitions.
- Shipment timeline generation.
- Password hashing and verification.
- Cart quantity normalization.

### API Tests

- Register duplicate email returns conflict.
- Login wrong password returns unauthorized.
- Anonymous checkout returns unauthorized.
- Adding the same product twice increments or updates quantity.
- Checkout creates order, order items, and payment.
- Payment confirmation changes order to `paid`.
- Order detail returns shipment timeline after payment.

### E2E Tests

One northstar Playwright flow:

```text
register -> search product -> product detail -> add to cart -> checkout -> fake payment -> orders -> shipment detail
```

Assertions:

- User remains logged in after page navigation.
- Cart shows selected product and total.
- Checkout cannot proceed without a shipping address.
- Fake payment creates a paid order.
- Order detail shows immutable product snapshot.
- Shipment timeline has at least one generated event.

## Deployment

Cloudflare setup:

```powershell
wrangler d1 create fake-shopping-db
wrangler d1 migrations apply fake-shopping-db --remote
```

Pages configuration:

- Build command: `npm run build`
- Output directory: `dist`
- D1 binding: `DB`

Local development should use a script wrapping Cloudflare Pages dev with the D1 binding. The exact command will be finalized during implementation after project scaffolding because Pages Functions layout can affect dev command shape.

## v1 Milestones

### M1: Workspace and Database

- Scaffold Vite React TypeScript app.
- Add Cloudflare config.
- Add D1 migration.
- Add seed catalog.
- Add domain test harness.

### M2: Catalog

- Homepage.
- Category page.
- Search.
- Product detail.
- Catalog API.

### M3: Auth

- Register.
- Login.
- Logout.
- Session cookie.
- Protected route handling.

### M4: Cart and Checkout

- Cart API and UI.
- Quantity updates.
- Checkout review.
- Order and payment creation.

### M5: Fake Payment and Shipment

- Fake payment confirmation.
- Order list and order detail.
- Lazy shipment timeline.
- Northstar E2E flow.

### M6: Deployment Readiness

- Build verification.
- D1 migration instructions.
- Cloudflare Pages deployment notes.
- README quick start.

## Acceptance Criteria

- The site builds with `npm run build`.
- Unit/API tests pass with the project test command.
- E2E northstar passes with Playwright using local Cloudflare dev.
- D1 schema is represented by migration files under `migrations/`.
- Seed data creates at least 12 top-level categories and at least 144 active products.
- Anonymous users can browse products but cannot checkout.
- A registered user can complete the full fake commerce flow.
- Fake payment creates durable order and payment rows in D1.
- Paid order details show shipment status and timeline.
- No v1 feature requires Supabase, Vercel, email sending, real payment APIs, cron, or R2.

## Implementation Defaults

- API routes use Cloudflare Pages Functions route files.
- D1 queries use raw prepared statements with `bind()`.
- Styling uses plain CSS files and small React components; no Tailwind or component framework in v1.
- Password hashing uses Web Crypto PBKDF2.

These defaults keep dependency count and platform cost low.
