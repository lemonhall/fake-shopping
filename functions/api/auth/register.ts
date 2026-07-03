import { registerUser } from "../../../src/lib/auth-service";
import { createD1AuthStore } from "../../../src/lib/d1-auth-store";
import { jsonResponse } from "../../../src/lib/http";

type Env = { DB: D1Database };

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const result = await registerUser(createD1AuthStore(env.DB), await request.json());
  return jsonResponse(result);
};
