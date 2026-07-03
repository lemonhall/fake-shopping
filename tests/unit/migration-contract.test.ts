import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("D1 migrations", () => {
  it("creates required commerce tables", () => {
    const sql = readFileSync("migrations/0001_initial_schema.sql", "utf8");
    for (const table of [
      "users",
      "sessions",
      "categories",
      "products",
      "cart_items",
      "orders",
      "order_items",
      "payments",
      "shipments",
      "shipment_events"
    ]) {
      expect(sql).toContain(`CREATE TABLE IF NOT EXISTS ${table}`);
    }
  });

  it("seeds a broad fake marketplace catalog", () => {
    const sql = readFileSync("migrations/0002_seed_catalog.sql", "utf8");
    expect((sql.match(/INSERT INTO categories/g) ?? []).length).toBeGreaterThanOrEqual(1);
    expect((sql.match(/INSERT INTO products/g) ?? []).length).toBeGreaterThanOrEqual(1);
    expect((sql.match(/prod-/g) ?? []).length).toBeGreaterThanOrEqual(144);
  });
});
