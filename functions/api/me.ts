import { getCurrentUser } from "../../src/lib/auth-service";
import { createD1AuthStore } from "../../src/lib/d1-auth-store";
import { jsonResponse, readCookie } from "../../src/lib/http";

type Env = { DB: D1Database };

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  return jsonResponse(await getCurrentUser(createD1AuthStore(env.DB), readCookie(request, "fs_session")));
};
