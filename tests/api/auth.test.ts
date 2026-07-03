import { describe, expect, it } from "vitest";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
  type AuthStore
} from "../../src/lib/auth-service";

function createMemoryAuthStore(): AuthStore {
  const users = new Map<string, Awaited<ReturnType<AuthStore["findUserByEmail"]>> & { id: string }>();
  const sessions = new Map<string, { id: string; userId: string; tokenHash: string; expiresAt: string }>();

  return {
    async findUserByEmail(email) {
      return users.get(email.toLowerCase()) ?? null;
    },
    async findUserById(userId) {
      return Array.from(users.values()).find((user) => user?.id === userId) ?? null;
    },
    async createUser(user) {
      users.set(user.email.toLowerCase(), user);
    },
    async createSession(session) {
      sessions.set(session.tokenHash, session);
    },
    async findSessionByTokenHash(tokenHash) {
      return sessions.get(tokenHash) ?? null;
    },
    async deleteSessionByTokenHash(tokenHash) {
      sessions.delete(tokenHash);
    }
  };
}

describe("auth api service", () => {
  it("registers a user and rejects duplicate email", async () => {
    const store = createMemoryAuthStore();
    const first = await registerUser(store, {
      email: "lemon@example.com",
      password: "secret123",
      displayName: "柠檬叔"
    });
    const second = await registerUser(store, {
      email: "LEMON@example.com",
      password: "secret123",
      displayName: "柠檬叔"
    });

    expect(first.status).toBe(201);
    expect(first.body.ok).toBe(true);
    expect(second.status).toBe(409);
    expect(second.body.ok).toBe(false);
  });

  it("logs in with correct password and rejects a wrong password", async () => {
    const store = createMemoryAuthStore();
    await registerUser(store, {
      email: "lemon@example.com",
      password: "secret123",
      displayName: "柠檬叔"
    });

    const wrong = await loginUser(store, { email: "lemon@example.com", password: "wrong" });
    const right = await loginUser(store, { email: "lemon@example.com", password: "secret123" });

    expect(wrong.status).toBe(401);
    expect(right.status).toBe(200);
    expect(right.sessionToken).toMatch(/[a-f0-9]{64}/);
  });

  it("returns current user from a valid session and logs out", async () => {
    const store = createMemoryAuthStore();
    await registerUser(store, {
      email: "lemon@example.com",
      password: "secret123",
      displayName: "柠檬叔"
    });
    const login = await loginUser(store, { email: "lemon@example.com", password: "secret123" });

    const me = await getCurrentUser(store, login.sessionToken!);
    const logout = await logoutUser(store, login.sessionToken!);
    const afterLogout = await getCurrentUser(store, login.sessionToken!);

    expect(me.status).toBe(200);
    expect(me.body.ok && me.body.data.displayName).toBe("柠檬叔");
    expect(logout.status).toBe(200);
    expect(afterLogout.status).toBe(401);
  });
});
