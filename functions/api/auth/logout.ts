import { logoutUser } from "../../../src/lib/auth-service";
import { createD1AuthStore } from "../../../src/lib/d1-auth-store";
import { clearSessionCookie, jsonResponse, readCookie } from "../../../src/lib/http";

type Env = { DB: D1Database };

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const result = await logoutUser(createD1AuthStore(env.DB), readCookie(request, "fs_session"));
  return jsonResponse({ ...result, headers: { "set-cookie": clearSessionCookie() } });
};
