import type { CartRecord, CommerceStore, OrderItemRecord, OrderRecord, PaymentRecord, ProductRecord } from "./commerce-service";

type ProductRow = { id: string; category_id: string; slug: string; title: string; description: string; price_cents: number; currency: string; stock: number; rating: number; review_count: number; image_url: string };
type CartRow = { id: string; user_id: string; product_id: string; quantity: number } & ProductRow;
type OrderRow = { id: string; order_no: string; user_id: string; status: OrderRecord["status"]; subtotal_cents: number; shipping_cents: number; total_cents: number; currency: string; shipping_address_json: string; created_at: string; paid_at: string | null; delivered_at: string | null };
type OrderItemRow = { id: string; order_id: string; product_id: string; product_title: string; product_slug: string; image_url: string; unit_price_cents: number; quantity: number; line_total_cents: number };
type PaymentRow = { id: string; order_id: string; provider: "fake"; method: string; status: PaymentRecord["status"]; amount_cents: number; created_at: string; confirmed_at: string | null };

function product(row: ProductRow): ProductRecord {
  return { id: row.id, categoryId: row.category_id, slug: row.slug, title: row.title, description: row.description, priceCents: row.price_cents, currency: row.currency, stock: row.stock, rating: row.rating, reviewCount: row.review_count, imageUrl: row.image_url };
}
function order(row: OrderRow): OrderRecord {
  return { id: row.id, orderNo: row.order_no, userId: row.user_id, status: row.status, subtotalCents: row.subtotal_cents, shippingCents: row.shipping_cents, totalCents: row.total_cents, currency: row.currency, shippingAddressJson: row.shipping_address_json, createdAt: row.created_at, paidAt: row.paid_at, deliveredAt: row.delivered_at };
}
function orderItem(row: OrderItemRow): OrderItemRecord {
  return { id: row.id, orderId: row.order_id, productId: row.product_id, productTitle: row.product_title, productSlug: row.product_slug, imageUrl: row.image_url, unitPriceCents: row.unit_price_cents, quantity: row.quantity, lineTotalCents: row.line_total_cents };
}
function payment(row: PaymentRow): PaymentRecord {
  return { id: row.id, orderId: row.order_id, provider: row.provider, method: row.method, status: row.status, amountCents: row.amount_cents, createdAt: row.created_at, confirmedAt: row.confirmed_at };
}

export function createD1CommerceStore(db: D1Database): CommerceStore {
  return {
    async listProducts(query) {
      const q = `%${query.q ?? ""}%`;
      const category = query.category ?? "%";
      const { results } = await db.prepare("SELECT p.* FROM products p JOIN categories c ON c.id = p.category_id WHERE p.is_active = 1 AND c.slug LIKE ? AND (p.title LIKE ? OR p.description LIKE ?) ORDER BY p.created_at DESC LIMIT 24").bind(category, q, q).all<ProductRow>();
      return results.map(product);
    },
    async findProductById(productId) {
      const row = await db.prepare("SELECT * FROM products WHERE id = ? AND is_active = 1").bind(productId).first<ProductRow>();
      return row ? product(row) : null;
    },
    async findProductBySlug(slug) {
      const row = await db.prepare("SELECT * FROM products WHERE slug = ? AND is_active = 1").bind(slug).first<ProductRow>();
      return row ? product(row) : null;
    },
    async getCartItems(userId) {
      const { results } = await db.prepare("SELECT ci.id, ci.user_id, ci.product_id, ci.quantity, p.* FROM cart_items ci JOIN products p ON p.id = ci.product_id WHERE ci.user_id = ? ORDER BY ci.created_at").bind(userId).all<CartRow>();
      return results.map((row) => ({ id: row.id, userId: row.user_id, productId: row.product_id, quantity: row.quantity, product: product(row) }));
    },
    async upsertCartItem(userId, productId, quantity) {
      const now = new Date().toISOString();
      await db.prepare("INSERT INTO cart_items (id, user_id, product_id, quantity, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(user_id, product_id) DO UPDATE SET quantity = excluded.quantity, updated_at = excluded.updated_at").bind(`cart_${crypto.randomUUID()}`, userId, productId, quantity, now, now).run();
    },
    async clearCart(userId) {
      await db.prepare("DELETE FROM cart_items WHERE user_id = ?").bind(userId).run();
    },
    async createOrderBundle(bundle) {
      await db.batch([
        db.prepare("INSERT INTO orders (id, order_no, user_id, status, subtotal_cents, shipping_cents, total_cents, currency, shipping_address_json, created_at, paid_at, delivered_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(bundle.order.id, bundle.order.orderNo, bundle.order.userId, bundle.order.status, bundle.order.subtotalCents, bundle.order.shippingCents, bundle.order.totalCents, bundle.order.currency, bundle.order.shippingAddressJson, bundle.order.createdAt, bundle.order.paidAt, bundle.order.deliveredAt),
        ...bundle.items.map((item) => db.prepare("INSERT INTO order_items (id, order_id, product_id, product_title, product_slug, image_url, unit_price_cents, quantity, line_total_cents) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(item.id, item.orderId, item.productId, item.productTitle, item.productSlug, item.imageUrl, item.unitPriceCents, item.quantity, item.lineTotalCents)),
        db.prepare("INSERT INTO payments (id, order_id, provider, method, status, amount_cents, created_at, confirmed_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").bind(bundle.payment.id, bundle.payment.orderId, bundle.payment.provider, bundle.payment.method, bundle.payment.status, bundle.payment.amountCents, bundle.payment.createdAt, bundle.payment.confirmedAt)
      ]);
    },
    async updatePaymentPaid(paymentId, confirmedAt) {
      const found = await this.findPayment(paymentId);
      if (!found) return;
      await db.batch([
        db.prepare("UPDATE payments SET status = 'paid', confirmed_at = ? WHERE id = ?").bind(confirmedAt, paymentId),
        db.prepare("UPDATE orders SET status = 'paid', paid_at = ? WHERE id = ?").bind(confirmedAt, found.orderId)
      ]);
    },
    async findPayment(paymentId) {
      const row = await db.prepare("SELECT * FROM payments WHERE id = ?").bind(paymentId).first<PaymentRow>();
      return row ? payment(row) : null;
    },
    async findOrderForUser(userId, orderId) {
      const row = await db.prepare("SELECT * FROM orders WHERE id = ? AND user_id = ?").bind(orderId, userId).first<OrderRow>();
      return row ? order(row) : null;
    },
    async getOrderItems(orderId) {
      const { results } = await db.prepare("SELECT * FROM order_items WHERE order_id = ?").bind(orderId).all<OrderItemRow>();
      return results.map(orderItem);
    }
  };
}
