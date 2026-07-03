import { describe, expect, it } from "vitest";
import { matchRoute } from "../../src/app/routes";

describe("routes", () => {
  it("matches storefront routes", () => {
    expect(matchRoute("/")).toEqual({ name: "home", params: {} });
    expect(matchRoute("/category/electronics")).toEqual({ name: "category", params: { slug: "electronics" } });
    expect(matchRoute("/product/prod-electronics-001")).toEqual({ name: "product", params: { slug: "prod-electronics-001" } });
    expect(matchRoute("/cart")).toEqual({ name: "cart", params: {} });
    expect(matchRoute("/checkout")).toEqual({ name: "checkout", params: {} });
    expect(matchRoute("/orders")).toEqual({ name: "orders", params: {} });
    expect(matchRoute("/orders/order_123")).toEqual({ name: "orderDetail", params: { orderId: "order_123" } });
  });
});
