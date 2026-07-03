export type OrderStatus = "pending_payment" | "paid" | "shipping" | "delivered" | "canceled";
export type OrderEvent = "payment_paid" | "payment_canceled" | "shipment_created" | "shipment_delivered";

export type PaymentStatus = "created" | "paid" | "failed" | "canceled";
export type PaymentEvent = "confirm" | "fail" | "cancel";

const orderTransitions: Record<OrderStatus, Partial<Record<OrderEvent, OrderStatus>>> = {
  pending_payment: {
    payment_paid: "paid",
    payment_canceled: "canceled"
  },
  paid: {
    shipment_created: "shipping"
  },
  shipping: {
    shipment_delivered: "delivered"
  },
  delivered: {},
  canceled: {}
};

const paymentTransitions: Record<PaymentStatus, Partial<Record<PaymentEvent, PaymentStatus>>> = {
  created: {
    confirm: "paid",
    fail: "failed",
    cancel: "canceled"
  },
  paid: {},
  failed: {},
  canceled: {}
};

export function transitionOrderStatus(current: OrderStatus, event: OrderEvent): OrderStatus {
  const next = orderTransitions[current][event];
  if (!next) {
    throw new Error(`Invalid order transition: ${current} + ${event}`);
  }

  return next;
}

export function transitionPaymentStatus(current: PaymentStatus, event: PaymentEvent): PaymentStatus {
  const next = paymentTransitions[current][event];
  if (!next) {
    throw new Error(`Invalid payment transition: ${current} + ${event}`);
  }

  return next;
}
