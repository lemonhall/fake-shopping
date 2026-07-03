import { describe, expect, it } from "vitest";
import { formatCny, sumLineItems } from "../../src/domain/money";

describe("money", () => {
  it("formats integer cents as CNY", () => {
    expect(formatCny(129900)).toBe("¥1,299.00");
  });

  it("sums line items using integer cents", () => {
    expect(
      sumLineItems([
        { unitPriceCents: 1999, quantity: 2 },
        { unitPriceCents: 300, quantity: 3 }
      ])
    ).toBe(4898);
  });
});
