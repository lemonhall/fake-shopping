import type { ProductRecord } from "../lib/commerce-service";

export type User = { id: string; email: string; displayName: string };
export type Category = { id: string; slug: string; name: string; sort_order: number };

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    credentials: "same-origin",
    headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
    ...init
  });
  const envelope = await response.json();
  if (!envelope.ok) throw new Error(envelope.error.message);
  return envelope.data;
}

export const client = {
  me: () => api<User>("/api/me"),
  register: (body: { email: string; password: string; displayName: string }) =>
    api<User>("/api/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body: { email: string; password: string }) =>
    api<User>("/api/auth/login", { method: "POST", body: JSON.stringify(body) }),
  categories: () => api<{ items: Category[] }>("/api/categories"),
  products: (query = "") => api<{ items: ProductRecord[] }>(`/api/products${query}`),
  product: (slug: string) => api<ProductRecord>(`/api/products/${slug}`),
  addCart: (productId: string, quantity: number) =>
    api<{ added: true }>("/api/cart/items", { method: "POST", body: JSON.stringify({ productId, quantity }) }),
  cart: () => api<{ items: Array<{ quantity: number; product: ProductRecord }> }>("/api/cart"),
  checkout: (shippingAddress: string) =>
    api<any>("/api/checkout", { method: "POST", body: JSON.stringify({ shippingAddress }) }),
  confirmPayment: (paymentId: string) => api<{ paid: true }>(`/api/payments/${paymentId}/confirm`, { method: "POST" }),
  order: (orderId: string) => api<any>(`/api/orders/${orderId}`),
  orders: () => api<{ items: any[] }>("/api/orders")
};
