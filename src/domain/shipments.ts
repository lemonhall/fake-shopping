export type ShipmentStatus =
  | "created"
  | "packed"
  | "picked_up"
  | "in_transit"
  | "out_for_delivery"
  | "delivered";

export type ShipmentEvent = {
  eventTimeIso: string;
  status: ShipmentStatus;
  location: string;
  message: string;
};

export type ShipmentTimeline = {
  status: ShipmentStatus;
  events: ShipmentEvent[];
};

type ShipmentStage = {
  status: ShipmentStatus;
  offsetMinutes: number;
  location: string;
  message: (orderNo: string) => string;
};

const stages: ShipmentStage[] = [
  {
    status: "created",
    offsetMinutes: 0,
    location: "Fake Shopping System",
    message: (orderNo) => `Fake shipment created for order ${orderNo}.`
  },
  {
    status: "packed",
    offsetMinutes: 2,
    location: "Xi'an Warehouse A",
    message: () => "Items packed by the imaginary warehouse team."
  },
  {
    status: "picked_up",
    offsetMinutes: 5,
    location: "Xi'an Sorting Center",
    message: () => "Package picked up by Fake Express."
  },
  {
    status: "in_transit",
    offsetMinutes: 10,
    location: "Shaanxi Transit Hub",
    message: () => "Package is moving through the fake logistics network."
  },
  {
    status: "out_for_delivery",
    offsetMinutes: 15,
    location: "Yanta Delivery Station",
    message: () => "Courier is pretending to deliver your package."
  },
  {
    status: "delivered",
    offsetMinutes: 20,
    location: "Destination",
    message: () => "Package delivered. The shopping was fake, but the dopamine was real."
  }
];

export function generateShipmentTimeline(input: {
  paidAtIso: string;
  nowIso: string;
  orderNo: string;
}): ShipmentTimeline {
  const paidAtMs = new Date(input.paidAtIso).getTime();
  const nowMs = new Date(input.nowIso).getTime();
  const elapsedMinutes = Math.max(0, Math.floor((nowMs - paidAtMs) / 60_000));

  const events = stages
    .filter((stage) => elapsedMinutes >= stage.offsetMinutes)
    .map((stage) => ({
      eventTimeIso: new Date(paidAtMs + stage.offsetMinutes * 60_000).toISOString(),
      status: stage.status,
      location: stage.location,
      message: stage.message(input.orderNo)
    }));

  return {
    status: events.at(-1)?.status ?? "created",
    events
  };
}
