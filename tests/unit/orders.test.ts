import { describe, expect, it } from "vitest";
import {
  transitionOrderStatus,
  transitionPaymentStatus,
  type OrderEvent,
  type OrderStatus,
  type PaymentEvent,
  type PaymentStatus
} from "../../src/domain/orders";

describe("order state machine", () => {
  it("moves a pending order through the happy path", () => {
    let status: OrderStatus = "pending_payment";
    status = transitionOrderStatus(status, "payment_paid");
    status = transitionOrderStatus(status, "shipment_created");
    status = transitionOrderStatus(status, "shipment_delivered");
    expect(status).toBe("delivered");
  });

  it("rejects invalid order transitions", () => {
    expect(() => transitionOrderStatus("delivered", "payment_paid")).toThrow("Invalid order transition");
  });

  it("keeps payment transitions explicit", () => {
    const paid: PaymentStatus = transitionPaymentStatus("created", "confirm");
    const failed: PaymentStatus = transitionPaymentStatus("created", "fail");
    const canceled: PaymentStatus = transitionPaymentStatus("created", "cancel");
    expect([paid, failed, canceled]).toEqual(["paid", "failed", "canceled"]);
  });

  it("rejects invalid payment transitions", () => {
    expect(() => transitionPaymentStatus("paid", "fail")).toThrow("Invalid payment transition");
  });
});

void (undefined as unknown as OrderEvent);
void (undefined as unknown as PaymentEvent);
