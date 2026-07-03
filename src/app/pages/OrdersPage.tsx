import { useEffect, useState } from "react";
import { formatCny } from "../../domain/money";
import { client } from "../api-client";
import { navigate } from "../routes";

export function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    void client.orders().then((data) => setOrders(data.items)).catch(() => navigate("/login"));
  }, []);

  return (
    <section>
      <h1 className="page-title">订单</h1>
      {orders.map((order) => (
        <article className="line-item" key={order.id}>
          <span>{order.order_no}</span>
          <span>{order.status}</span>
          <strong>{formatCny(order.total_cents)}</strong>
          <button onClick={() => navigate(`/orders/${order.id}`)}>查看订单</button>
        </article>
      ))}
    </section>
  );
}
