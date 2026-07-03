import { describe, expect, it } from "vitest";
import { hashPassword, hashToken, verifyPassword } from "../../src/domain/auth";

describe("auth domain", () => {
  it("hashes and verifies passwords with a salt", async () => {
    const hash = await hashPassword("secret123", "salt-a");

    expect(hash).not.toBe("secret123");
    await expect(verifyPassword("secret123", "salt-a", hash)).resolves.toBe(true);
    await expect(verifyPassword("wrong", "salt-a", hash)).resolves.toBe(false);
  });

  it("hashes tokens deterministically without returning the raw token", async () => {
    const first = await hashToken("session-token");
    const second = await hashToken("session-token");

    expect(first).toBe(second);
    expect(first).not.toContain("session-token");
  });
});
