import { calculateCartTotals, normalizeQuantity } from "../domain/cart";
import { generateShipmentTimeline, type ShipmentTimeline } from "../domain/shipments";
import { failure, success, type ServiceResult } from "./http";

export type ProductRecord = {
  id: string;
  categoryId: string;
  slug: string;
  title: string;
  description: string;
  priceCents: number;
  currency: string;
  stock: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
};

export type CartRecord = { id: string; userId: string; productId: string; quantity: number; product: ProductRecord };
export type OrderRecord = {
  id: string;
  orderNo: string;
  userId: string;
  status: "pending_payment" | "paid" | "shipping" | "delivered" | "canceled";
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  currency: string;
  shippingAddressJson: string;
  createdAt: string;
  paidAt: string | null;
  deliveredAt: string | null;
};
export type OrderItemRecord = {
  id: string;
  orderId: string;
  productId: string;
  productTitle: string;
  productSlug: string;
  imageUrl: string;
  unitPriceCents: number;
  quantity: number;
  lineTotalCents: number;
};
export type PaymentRecord = {
  id: string;
  orderId: string;
  provider: "fake";
  method: string;
  status: "created" | "paid" | "failed" | "canceled";
  amountCents: number;
  createdAt: string;
  confirmedAt: string | null;
};

export type CommerceStore = {
  listProducts(query: { category?: string; q?: string; page?: number }): Promise<ProductRecord[]>;
  findProductById(productId: string): Promise<ProductRecord | null>;
  findProductBySlug(slug: string): Promise<ProductRecord | null>;
  getCartItems(userId: string): Promise<CartRecord[]>;
  upsertCartItem(userId: string, productId: string, quantity: number): Promise<void>;
  clearCart(userId: string): Promise<void>;
  createOrderBundle(bundle: { order: OrderRecord; items: OrderItemRecord[]; payment: PaymentRecord }): Promise<void>;
  updatePaymentPaid(paymentId: string, confirmedAt: string): Promise<void>;
  findPayment(paymentId: string): Promise<PaymentRecord | null>;
  findOrderForUser(userId: string, orderId: string): Promise<OrderRecord | null>;
  getOrderItems(orderId: string): Promise<OrderItemRecord[]>;
};

function randomId(prefix: string): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  const hex = Array.from(bytes).map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${prefix}_${hex}`;
}

function orderNo(now: Date): string {
  const compact = now.toISOString().replace(/\D/g, "").slice(0, 14);
  return `FS${compact}${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`;
}

export async function listProducts(
  store: CommerceStore,
  query: { category?: string; q?: string; page?: number }
): Promise<ServiceResult<{ items: ProductRecord[] }>> {
  return success(200, { items: await store.listProducts(query) });
}

export async function addCartItem(
  store: CommerceStore,
  userId: string | null,
  input: { productId: string; quantity: number }
): Promise<ServiceResult<{ added: true }>> {
  if (!userId) return failure(401, "unauthorized", "Login is required.");
  const product = await store.findProductById(input.productId);
  if (!product) return failure(404, "product_not_found", "Product was not found.");
  await store.upsertCartItem(userId, input.productId, normalizeQuantity(input.quantity));
  return success(200, { added: true });
}

export async function checkout(
  store: CommerceStore,
  userId: string | null,
  input: { shippingAddress: string }
): Promise<ServiceResult<{ order: OrderRecord; payment: PaymentRecord }>> {
  if (!userId) return failure(401, "unauthorized", "Login is required.");
  if (!input.shippingAddress.trim()) return failure(400, "validation_error", "Shipping address is required.");

  const cartItems = await store.getCartItems(userId);
  if (cartItems.length === 0) return failure(400, "empty_cart", "Cart is empty.");

  const totals = calculateCartTotals(cartItems.map((item) => ({ unitPriceCents: item.product.priceCents, quantity: item.quantity })));
  const now = new Date();
  const order: OrderRecord = {
    id: randomId("order"),
    orderNo: orderNo(now),
    userId,
    status: "pending_payment",
    subtotalCents: totals.subtotalCents,
    shippingCents: totals.shippingCents,
    totalCents: totals.totalCents,
    currency: "CNY",
    shippingAddressJson: JSON.stringify({ address: input.shippingAddress.trim() }),
    createdAt: now.toISOString(),
    paidAt: null,
    deliveredAt: null
  };
  const items = cartItems.map((item) => ({
    id: randomId("item"),
    orderId: order.id,
    productId: item.product.id,
    productTitle: item.product.title,
    productSlug: item.product.slug,
    imageUrl: item.product.imageUrl,
    unitPriceCents: item.product.priceCents,
    quantity: item.quantity,
    lineTotalCents: item.product.priceCents * item.quantity
  }));
  const payment: PaymentRecord = {
    id: randomId("pay"),
    orderId: order.id,
    provider: "fake",
    method: "fake_card",
    status: "created",
    amountCents: order.totalCents,
    createdAt: order.createdAt,
    confirmedAt: null
  };

  await store.createOrderBundle({ order, items, payment });
  await store.clearCart(userId);
  return success(201, { order, payment });
}

export async function confirmPayment(
  store: CommerceStore,
  userId: string | null,
  paymentId: string
): Promise<ServiceResult<{ paid: true }>> {
  if (!userId) return failure(401, "unauthorized", "Login is required.");
  const payment = await store.findPayment(paymentId);
  if (!payment) return failure(404, "payment_not_found", "Payment was not found.");
  const order = await store.findOrderForUser(userId, payment.orderId);
  if (!order) return failure(404, "order_not_found", "Order was not found.");
  await store.updatePaymentPaid(paymentId, new Date().toISOString());
  return success(200, { paid: true });
}

export async function getOrderDetail(
  store: CommerceStore,
  userId: string | null,
  orderId: string,
  nowIso = new Date().toISOString()
): Promise<ServiceResult<{ order: OrderRecord; items: OrderItemRecord[]; shipment: ShipmentTimeline }>> {
  if (!userId) return failure(401, "unauthorized", "Login is required.");
  const order = await store.findOrderForUser(userId, orderId);
  if (!order) return failure(404, "order_not_found", "Order was not found.");
  const items = await store.getOrderItems(orderId);
  const shipment = order.paidAt
    ? generateShipmentTimeline({ orderNo: order.orderNo, paidAtIso: order.paidAt, nowIso })
    : { status: "created" as const, events: [] };
  return success(200, { order, items, shipment });
}
