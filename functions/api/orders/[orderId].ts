import { getOrderDetail } from "../../../src/lib/commerce-service";
import { requireUserId } from "../../../src/lib/current-user";
import { createD1CommerceStore } from "../../../src/lib/d1-commerce-store";
import { jsonResponse } from "../../../src/lib/http";

type Env = { DB: D1Database };

export const onRequestGet: PagesFunction<Env> = async ({ request, env, params }) => {
  const result = await getOrderDetail(createD1CommerceStore(env.DB), await requireUserId(request, env.DB), String(params.orderId));
  return jsonResponse(result);
};
