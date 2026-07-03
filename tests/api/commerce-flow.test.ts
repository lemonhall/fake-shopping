import { describe, expect, it } from "vitest";
import {
  addCartItem,
  checkout,
  confirmPayment,
  getOrderDetail,
  listProducts,
  type CommerceStore,
  type ProductRecord
} from "../../src/lib/commerce-service";

function createMemoryCommerceStore(): CommerceStore {
  const products = new Map<string, ProductRecord>([
    [
      "prod-electronics-001",
      {
        id: "prod-electronics-001",
        categoryId: "cat-electronics",
        slug: "prod-electronics-001",
        title: "Noise Canceling Headphones",
        description: "A fake flagship headset.",
        priceCents: 29900,
        currency: "CNY",
        stock: 8,
        rating: 4.8,
        reviewCount: 1204,
        imageUrl: "/placeholder.svg"
      }
    ]
  ]);
  const cart = new Map<string, { id: string; userId: string; productId: string; quantity: number }>();
  const orders = new Map<string, any>();
  const payments = new Map<string, any>();
  const orderItems = new Map<string, any[]>();

  return {
    async listProducts() {
      return Array.from(products.values());
    },
    async findProductById(productId) {
      return products.get(productId) ?? null;
    },
    async findProductBySlug(slug) {
      return Array.from(products.values()).find((product) => product.slug === slug) ?? null;
    },
    async getCartItems(userId) {
      return Array.from(cart.values())
        .filter((item) => item.userId === userId)
        .map((item) => ({ ...item, product: products.get(item.productId)! }));
    },
    async upsertCartItem(userId, productId, quantity) {
      const key = `${userId}:${productId}`;
      const existing = cart.get(key);
      cart.set(key, {
        id: existing?.id ?? `cart_${cart.size + 1}`,
        userId,
        productId,
        quantity
      });
    },
    async clearCart(userId) {
      for (const [key, item] of cart) {
        if (item.userId === userId) cart.delete(key);
      }
    },
    async createOrderBundle(bundle) {
      orders.set(bundle.order.id, bundle.order);
      payments.set(bundle.payment.id, bundle.payment);
      orderItems.set(bundle.order.id, bundle.items);
    },
    async updatePaymentPaid(paymentId, confirmedAt) {
      const payment = payments.get(paymentId);
      payment.status = "paid";
      payment.confirmedAt = confirmedAt;
      const order = orders.get(payment.orderId);
      order.status = "paid";
      order.paidAt = confirmedAt;
    },
    async findPayment(paymentId) {
      return payments.get(paymentId) ?? null;
    },
    async findOrderForUser(userId, orderId) {
      const order = orders.get(orderId);
      return order?.userId === userId ? order : null;
    },
    async getOrderItems(orderId) {
      return orderItems.get(orderId) ?? [];
    }
  };
}

describe("commerce flow service", () => {
  it("blocks anonymous checkout", async () => {
    const result = await checkout(createMemoryCommerceStore(), null, { shippingAddress: "x" });
    expect(result.status).toBe(401);
  });

  it("runs list products, cart, checkout, fake payment, and order detail", async () => {
    const store = createMemoryCommerceStore();
    const products = await listProducts(store, {});
    await addCartItem(store, "user_1", { productId: products.body.ok ? products.body.data.items[0]!.id : "", quantity: 2 });
    const checkoutResult = await checkout(store, "user_1", { shippingAddress: "西安市雁塔区 fake 路 1 号" });
    const paymentId = checkoutResult.body.ok ? checkoutResult.body.data.payment.id : "";
    const orderId = checkoutResult.body.ok ? checkoutResult.body.data.order.id : "";
    const paid = await confirmPayment(store, "user_1", paymentId);
    const detail = await getOrderDetail(store, "user_1", orderId, "2026-07-03T10:30:00.000Z");

    expect(products.status).toBe(200);
    expect(checkoutResult.status).toBe(201);
    expect(paid.status).toBe(200);
    expect(detail.body.ok && detail.body.data.order.status).toBe("paid");
    expect(detail.body.ok && detail.body.data.items[0]?.productTitle).toBe("Noise Canceling Headphones");
    expect(detail.body.ok && detail.body.data.shipment.events.length).toBeGreaterThan(0);
  });
});
