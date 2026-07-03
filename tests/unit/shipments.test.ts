import { describe, expect, it } from "vitest";
import { generateShipmentTimeline } from "../../src/domain/shipments";

describe("shipments", () => {
  it("generates early shipment events for a newly paid order", () => {
    const timeline = generateShipmentTimeline({
      orderNo: "FS202607030001",
      paidAtIso: "2026-07-03T10:00:00.000Z",
      nowIso: "2026-07-03T10:01:00.000Z"
    });

    expect(timeline.status).toBe("created");
    expect(timeline.events).toHaveLength(1);
    expect(timeline.events[0]?.message).toContain("order FS202607030001");
  });

  it("advances shipment status lazily from elapsed time", () => {
    const timeline = generateShipmentTimeline({
      orderNo: "FS202607030001",
      paidAtIso: "2026-07-03T10:00:00.000Z",
      nowIso: "2026-07-03T10:25:00.000Z"
    });

    expect(timeline.status).toBe("delivered");
    expect(timeline.events.map((event) => event.status)).toEqual([
      "created",
      "packed",
      "picked_up",
      "in_transit",
      "out_for_delivery",
      "delivered"
    ]);
  });
});
