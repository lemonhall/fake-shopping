import { loginUser } from "../../../src/lib/auth-service";
import { createD1AuthStore } from "../../../src/lib/d1-auth-store";
import { jsonResponse, sessionCookie } from "../../../src/lib/http";

type Env = { DB: D1Database };

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const result = await loginUser(createD1AuthStore(env.DB), await request.json());
  const headers =
    result.sessionToken && result.expiresAt
      ? { "set-cookie": sessionCookie(result.sessionToken, result.expiresAt) }
      : undefined;
  return jsonResponse({ status: result.status, body: result.body, headers });
};
