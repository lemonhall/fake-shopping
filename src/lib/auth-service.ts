import { hashPassword, hashToken, verifyPassword } from "../domain/auth";
import { failure, success, type ServiceResult } from "./http";

export type StoredUser = {
  id: string;
  email: string;
  displayName: string;
  passwordHash: string;
  passwordSalt: string;
  createdAt: string;
};

export type StoredSession = {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: string;
};

export type AuthStore = {
  findUserByEmail(email: string): Promise<StoredUser | null>;
  findUserById(userId: string): Promise<StoredUser | null>;
  createUser(user: StoredUser): Promise<void>;
  createSession(session: StoredSession): Promise<void>;
  findSessionByTokenHash(tokenHash: string): Promise<StoredSession | null>;
  deleteSessionByTokenHash(tokenHash: string): Promise<void>;
};

export type PublicUser = {
  id: string;
  email: string;
  displayName: string;
};

const SESSION_DAYS = 14;

function publicUser(user: StoredUser): PublicUser {
  return { id: user.id, email: user.email, displayName: user.displayName };
}

function randomHex(bytes: number): string {
  const values = crypto.getRandomValues(new Uint8Array(bytes));
  return Array.from(values)
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("");
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function registerUser(
  store: AuthStore,
  input: { email: string; password: string; displayName: string }
): Promise<ServiceResult<PublicUser>> {
  const email = normalizeEmail(input.email);
  const displayName = input.displayName.trim();
  if (!email.includes("@") || input.password.length < 6 || displayName.length < 1) {
    return failure(400, "validation_error", "Email, display name, and password are required.");
  }

  if (await store.findUserByEmail(email)) {
    return failure(409, "duplicate_email", "This email is already registered.");
  }

  const passwordSalt = randomHex(16);
  const user: StoredUser = {
    id: `user_${randomHex(12)}`,
    email,
    displayName,
    passwordSalt,
    passwordHash: await hashPassword(input.password, passwordSalt),
    createdAt: new Date().toISOString()
  };
  await store.createUser(user);

  return success(201, publicUser(user));
}

export async function loginUser(
  store: AuthStore,
  input: { email: string; password: string }
): Promise<ServiceResult<PublicUser> & { sessionToken?: string; expiresAt?: string }> {
  const user = await store.findUserByEmail(normalizeEmail(input.email));
  if (!user || !(await verifyPassword(input.password, user.passwordSalt, user.passwordHash))) {
    return failure(401, "invalid_credentials", "Email or password is incorrect.");
  }

  const sessionToken = randomHex(32);
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000).toISOString();
  await store.createSession({
    id: `sess_${randomHex(12)}`,
    userId: user.id,
    tokenHash: await hashToken(sessionToken),
    expiresAt
  });

  return { ...success(200, publicUser(user)), sessionToken, expiresAt };
}

export async function getCurrentUser(
  store: AuthStore,
  sessionToken: string | null
): Promise<ServiceResult<PublicUser>> {
  if (!sessionToken) {
    return failure(401, "unauthorized", "Login is required.");
  }

  const session = await store.findSessionByTokenHash(await hashToken(sessionToken));
  if (!session || new Date(session.expiresAt).getTime() <= Date.now()) {
    return failure(401, "unauthorized", "Login is required.");
  }

  const user = await store.findUserById(session.userId);
  if (!user) {
    return failure(401, "unauthorized", "Login is required.");
  }

  return success(200, publicUser(user));
}

export async function logoutUser(
  store: AuthStore,
  sessionToken: string | null
): Promise<ServiceResult<{ loggedOut: true }>> {
  if (sessionToken) {
    await store.deleteSessionByTokenHash(await hashToken(sessionToken));
  }

  return success(200, { loggedOut: true });
}
