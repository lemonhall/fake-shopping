import { requireUserId } from "../../../src/lib/current-user";
import { failure, jsonResponse, success } from "../../../src/lib/http";

type Env = { DB: D1Database };

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const userId = await requireUserId(request, env.DB);
  if (!userId) return jsonResponse(failure(401, "unauthorized", "Login is required."));
  const { results } = await env.DB.prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC").bind(userId).all();
  return jsonResponse(success(200, { items: results }));
};
