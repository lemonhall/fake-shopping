import { useEffect, useState } from "react";
import { formatCny } from "../../domain/money";
import { client } from "../api-client";
import { navigate } from "../routes";

export function CartPage() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    void client.cart().then((data) => setItems(data.items)).catch(() => navigate("/login"));
  }, []);

  const total = items.reduce((sum, item) => sum + item.product.priceCents * item.quantity, 0);

  return (
    <section>
      <h1 className="page-title">购物车</h1>
      {items.map((item) => (
        <article className="line-item" key={item.product.id}>
          <span>{item.product.title}</span>
          <span>x {item.quantity}</span>
          <strong>{formatCny(item.product.priceCents * item.quantity)}</strong>
        </article>
      ))}
      <div className="checkout-bar">
        <strong>合计 {formatCny(total)}</strong>
        <button disabled={items.length === 0} onClick={() => navigate("/checkout")}>去结算</button>
      </div>
    </section>
  );
}
