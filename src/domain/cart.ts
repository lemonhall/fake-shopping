import { sumLineItems, type LineItemPrice } from "./money";

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 20;
const FREE_SHIPPING_THRESHOLD_CENTS = 5000;
const FLAT_SHIPPING_CENTS = 600;

export type CartTotals = {
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
};

export function normalizeQuantity(input: number): number {
  if (!Number.isFinite(input)) {
    return MIN_QUANTITY;
  }

  const quantity = Math.floor(input);
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, quantity));
}

export function calculateCartTotals(items: LineItemPrice[]): CartTotals {
  const subtotalCents = sumLineItems(items);
  const shippingCents =
    subtotalCents > 0 && subtotalCents < FREE_SHIPPING_THRESHOLD_CENTS ? FLAT_SHIPPING_CENTS : 0;

  return {
    subtotalCents,
    shippingCents,
    totalCents: subtotalCents + shippingCents
  };
}
