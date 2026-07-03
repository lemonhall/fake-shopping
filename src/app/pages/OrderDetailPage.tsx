import { useEffect, useState } from "react";
import { client } from "../api-client";

export function OrderDetailPage({ orderId }: { orderId: string }) {
  const [detail, setDetail] = useState<any>(null);

  useEffect(() => {
    void client.order(orderId).then(setDetail);
  }, [orderId]);

  if (!detail) return <p>Loading order...</p>;

  return (
    <section>
      <h1 className="page-title">订单详情</h1>
      <p>状态：{detail.order.status}</p>
      <h2>商品</h2>
      {detail.items.map((item: any) => (
        <article className="line-item" key={item.id}>
          <span>{item.productTitle}</span>
          <span>x {item.quantity}</span>
        </article>
      ))}
      <h2>物流轨迹</h2>
      <ol className="timeline">
        {detail.shipment.events.map((event: any) => (
          <li key={`${event.status}-${event.eventTimeIso}`}>
            <strong>{event.status}</strong>
            <span>{event.message}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
