# Fake Shopping v2 Mobile Assets Design

## Context

v1 已经完成 fake 电商主链路并部署到 Cloudflare Pages。v2 聚焦展示质量：移动端可用性、商品图不再使用单一占位符、商品描述更像真实电商。

## Goals

- Mobile layout is usable at 390px width.
- Product cards do not collapse or overflow on mobile.
- Header navigation works on mobile without crowding.
- Product images are copyright-safe and stored in the repo.
- Product descriptions are category-specific and less generic.

## Non-Goals

- No third-party stock image dependency.
- No R2 bucket.
- No real brand or trademarked product imagery.
- No generated bitmap dependency for v2; SVG illustrations are enough and cheaper.
- No admin UI.

## Asset Strategy

Use deterministic, repo-owned SVG product illustrations. Each category gets one distinct image:

- electronics
- home-kitchen
- clothing
- beauty
- books
- toys
- sports
- food
- office
- pet-supplies
- outdoor
- automotive

Seeded products reference `/assets/products/<category>.svg`. This avoids copyright risk, keeps Pages deploy small, and removes the single placeholder feel.

## Mobile Design

- Header wraps into two rows on narrow screens.
- Category buttons become horizontal scroll chips.
- Product grid uses two stable columns on mobile.
- Product detail switches to single-column layout.
- Cart line items become compact stacked rows.
- Buttons keep readable tap targets.

## Acceptance

- `npm run test` passes.
- `npm run build` passes.
- E2E flow passes.
- `tests/unit/asset-contract.test.ts` confirms no product seed references `/placeholder.svg`.
- `tests/unit/asset-contract.test.ts` confirms all referenced SVG assets exist.
- CSS includes explicit mobile rules for max-width 720px and max-width 480px.
- `https://fake-shopping.pages.dev` is redeployed after v2.

