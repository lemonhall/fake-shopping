import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("product copy and migration contract", () => {
  const seedSql = readFileSync("migrations/0002_seed_catalog.sql", "utf8");
  const v2MigrationPath = "migrations/0003_v2_assets_and_copy.sql";
  const v2MigrationSql = existsSync(v2MigrationPath) ? readFileSync(v2MigrationPath, "utf8") : "";

  it("does not ship generic placeholder marketplace wording", () => {
    const combined = `${seedSql}\n${v2MigrationSql}`.toLowerCase();

    for (const phrase of ["placeholder", "fake flagship", "fake marketplace"]) {
      expect(combined).not.toContain(phrase);
    }
  });

  it("has a v2 migration for already deployed D1 databases", () => {
    expect(existsSync(v2MigrationPath)).toBe(true);
    expect(v2MigrationSql).toContain("UPDATE products");
    expect(v2MigrationSql).toContain("title = CASE");
    expect(v2MigrationSql).toContain("image_url = CASE");
    expect(v2MigrationSql).toContain("description = CASE");
  });

  it("ships specific descriptions instead of repeated filler", () => {
    const descriptions = Array.from(seedSql.matchAll(/'prod-[^']+'[^,\n]*,[^,\n]*,[^,\n]*,[^,\n]*,\s*'([^']+)'/g)).map(
      (match) => match[1]!
    );

    expect(descriptions.length).toBe(144);
    expect(new Set(descriptions).size).toBeGreaterThanOrEqual(130);

    for (const description of descriptions) {
      expect(description.length).toBeGreaterThanOrEqual(58);
    }
  });

  it("keeps SQL migrations as terminated statements", () => {
    expect(seedSql.trimEnd()).toMatch(/;\s*$/);
    expect(v2MigrationSql.trimEnd()).toMatch(/;\s*$/);
  });

  it("updates every seeded product description in the v2 migration", () => {
    const productIds = Array.from(seedSql.matchAll(/'prod-[^']+'/g)).map((match) => match[0]);
    const uniqueProductIds = Array.from(new Set(productIds));

    for (const productId of uniqueProductIds) {
      expect(v2MigrationSql).toContain(`WHEN ${productId} THEN`);
    }
  });
});
