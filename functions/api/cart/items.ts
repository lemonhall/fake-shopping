import { addCartItem } from "../../../src/lib/commerce-service";
import { requireUserId } from "../../../src/lib/current-user";
import { createD1CommerceStore } from "../../../src/lib/d1-commerce-store";
import { jsonResponse } from "../../../src/lib/http";

type Env = { DB: D1Database };

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const result = await addCartItem(createD1CommerceStore(env.DB), await requireUserId(request, env.DB), await request.json());
  return jsonResponse(result);
};
