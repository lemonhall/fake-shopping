import { describe, expect, it } from "vitest";
import { calculateCartTotals, normalizeQuantity } from "../../src/domain/cart";

describe("cart", () => {
  it("normalizes quantities to a bounded positive integer", () => {
    expect(normalizeQuantity(0)).toBe(1);
    expect(normalizeQuantity(2.8)).toBe(2);
    expect(normalizeQuantity(99)).toBe(20);
  });

  it("calculates subtotal, shipping, and total", () => {
    expect(
      calculateCartTotals([
        { unitPriceCents: 1299, quantity: 2 },
        { unitPriceCents: 5000, quantity: 1 }
      ])
    ).toEqual({
      subtotalCents: 7598,
      shippingCents: 0,
      totalCents: 7598
    });
  });

  it("adds flat shipping for small carts", () => {
    expect(calculateCartTotals([{ unitPriceCents: 999, quantity: 1 }])).toEqual({
      subtotalCents: 999,
      shippingCents: 600,
      totalCents: 1599
    });
  });
});
