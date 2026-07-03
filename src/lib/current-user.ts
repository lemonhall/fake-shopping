import { getCurrentUser } from "./auth-service";
import { createD1AuthStore } from "./d1-auth-store";
import { readCookie } from "./http";

export async function requireUserId(request: Request, db: D1Database): Promise<string | null> {
  const result = await getCurrentUser(createD1AuthStore(db), readCookie(request, "fs_session"));
  return result.body.ok ? result.body.data.id : null;
}
