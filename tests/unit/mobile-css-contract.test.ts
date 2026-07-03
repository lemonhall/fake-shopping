import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("mobile css contract", () => {
  const css = readFileSync("src/app/styles.css", "utf8");

  it("defines responsive breakpoints for small phones and compact tablets", () => {
    expect(css).toContain("@media (max-width: 720px)");
    expect(css).toContain("@media (max-width: 480px)");
  });

  it("keeps product browsing usable on narrow screens", () => {
    expect(css).toMatch(/\.product-grid\s*{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
    expect(css).toMatch(/\.product-card button\s*{[^}]*min-height:\s*220px/s);
  });

  it("keeps header navigation and cart rows readable on phones", () => {
    expect(css).toMatch(/\.site-header nav\s*{[^}]*flex-wrap:\s*wrap/s);
    expect(css).toMatch(/\.line-item\s*{[^}]*grid-template-columns:\s*1fr/s);
    expect(css).toMatch(/\.checkout-bar\s*{[^}]*flex-direction:\s*column/s);
  });
});
