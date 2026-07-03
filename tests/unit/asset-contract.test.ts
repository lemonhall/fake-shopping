import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("product asset contract", () => {
  const seedSql = readFileSync("migrations/0002_seed_catalog.sql", "utf8");

  it("does not use the v1 placeholder image in product seed data", () => {
    expect(seedSql).not.toContain("/placeholder.svg");
  });

  it("references existing repo-owned product svg assets", () => {
    const references = Array.from(seedSql.matchAll(/'\/assets\/products\/([^']+\.svg)'/g)).map(
      (match) => match[1]!
    );
    expect(new Set(references).size).toBeGreaterThanOrEqual(12);

    for (const relative of references) {
      expect(existsSync(join("public", "assets", "products", relative))).toBe(true);
    }
  });
});
