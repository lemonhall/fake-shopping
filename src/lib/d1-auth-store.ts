import type { AuthStore, StoredSession, StoredUser } from "./auth-service";

type UserRow = {
  id: string;
  email: string;
  display_name: string;
  password_hash: string;
  password_salt: string;
  created_at: string;
};

type SessionRow = {
  id: string;
  user_id: string;
  token_hash: string;
  expires_at: string;
};

function mapUser(row: UserRow | null): StoredUser | null {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    passwordHash: row.password_hash,
    passwordSalt: row.password_salt,
    createdAt: row.created_at
  };
}

function mapSession(row: SessionRow | null): StoredSession | null {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    userId: row.user_id,
    tokenHash: row.token_hash,
    expiresAt: row.expires_at
  };
}

export function createD1AuthStore(db: D1Database): AuthStore {
  return {
    async findUserByEmail(email) {
      const row = await db
        .prepare("SELECT * FROM users WHERE email = ?")
        .bind(email)
        .first<UserRow>();
      return mapUser(row);
    },
    async findUserById(userId) {
      const row = await db.prepare("SELECT * FROM users WHERE id = ?").bind(userId).first<UserRow>();
      return mapUser(row);
    },
    async createUser(user) {
      await db
        .prepare(
          "INSERT INTO users (id, email, display_name, password_hash, password_salt, created_at) VALUES (?, ?, ?, ?, ?, ?)"
        )
        .bind(user.id, user.email, user.displayName, user.passwordHash, user.passwordSalt, user.createdAt)
        .run();
    },
    async createSession(session) {
      await db
        .prepare(
          "INSERT INTO sessions (id, user_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?)"
        )
        .bind(session.id, session.userId, session.tokenHash, session.expiresAt, new Date().toISOString())
        .run();
    },
    async findSessionByTokenHash(tokenHash) {
      const row = await db
        .prepare("SELECT id, user_id, token_hash, expires_at FROM sessions WHERE token_hash = ?")
        .bind(tokenHash)
        .first<SessionRow>();
      return mapSession(row);
    },
    async deleteSessionByTokenHash(tokenHash) {
      await db.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(tokenHash).run();
    }
  };
}
