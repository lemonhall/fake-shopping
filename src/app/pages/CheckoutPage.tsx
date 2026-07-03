import { useState } from "react";
import { client } from "../api-client";
import { navigate } from "../routes";

export function CheckoutPage() {
  const [shippingAddress, setShippingAddress] = useState("");
  const [paymentId, setPaymentId] = useState("");
  const [orderId, setOrderId] = useState("");
  const [paid, setPaid] = useState(false);

  async function submitOrder() {
    const result = await client.checkout(shippingAddress);
    setPaymentId(result.payment.id);
    setOrderId(result.order.id);
  }

  async function pay() {
    await client.confirmPayment(paymentId);
    setPaid(true);
  }

  return (
    <section className="form-panel">
      <h1>结算</h1>
      {!paymentId && (
        <>
          <label>收货地址<textarea value={shippingAddress} onChange={(event) => setShippingAddress(event.target.value)} /></label>
          <button onClick={submitOrder}>提交订单</button>
        </>
      )}
      {paymentId && !paid && <button onClick={pay}>确认假支付</button>}
      {paid && (
        <div>
          <h2>支付成功</h2>
          <button onClick={() => navigate(`/orders/${orderId}`)}>查看订单</button>
        </div>
      )}
    </section>
  );
}
