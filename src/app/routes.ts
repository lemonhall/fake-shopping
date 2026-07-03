export type Route =
  | { name: "home"; params: Record<string, never> }
  | { name: "category"; params: { slug: string } }
  | { name: "product"; params: { slug: string } }
  | { name: "cart"; params: Record<string, never> }
  | { name: "login"; params: Record<string, never> }
  | { name: "register"; params: Record<string, never> }
  | { name: "checkout"; params: Record<string, never> }
  | { name: "orders"; params: Record<string, never> }
  | { name: "orderDetail"; params: { orderId: string } };

export function matchRoute(pathname: string): Route {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return { name: "home", params: {} };
  if (parts[0] === "category" && parts[1]) return { name: "category", params: { slug: parts[1] } };
  if (parts[0] === "product" && parts[1]) return { name: "product", params: { slug: parts[1] } };
  if (parts[0] === "cart") return { name: "cart", params: {} };
  if (parts[0] === "login") return { name: "login", params: {} };
  if (parts[0] === "register") return { name: "register", params: {} };
  if (parts[0] === "checkout") return { name: "checkout", params: {} };
  if (parts[0] === "orders" && parts[1]) return { name: "orderDetail", params: { orderId: parts[1] } };
  if (parts[0] === "orders") return { name: "orders", params: {} };
  return { name: "home", params: {} };
}

export function navigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
