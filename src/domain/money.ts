export type LineItemPrice = { unitPriceCents: number; quantity: number };

export function sumLineItems(items: LineItemPrice[]): number {
  return items.reduce((total, item) => total + item.unitPriceCents * item.quantity, 0);
}

export function formatCny(cents: number): string {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY"
  }).format(cents / 100);
}
