import { requireUserId } from "../../../src/lib/current-user";
import { createD1CommerceStore } from "../../../src/lib/d1-commerce-store";
import { failure, jsonResponse, success } from "../../../src/lib/http";

type Env = { DB: D1Database };

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const userId = await requireUserId(request, env.DB);
  if (!userId) return jsonResponse(failure(401, "unauthorized", "Login is required."));
  const items = await createD1CommerceStore(env.DB).getCartItems(userId);
  return jsonResponse(success(200, { items }));
};
