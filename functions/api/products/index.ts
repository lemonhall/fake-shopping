import { listProducts } from "../../../src/lib/commerce-service";
import { createD1CommerceStore } from "../../../src/lib/d1-commerce-store";
import { jsonResponse } from "../../../src/lib/http";

type Env = { DB: D1Database };

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const url = new URL(request.url);
  const result = await listProducts(createD1CommerceStore(env.DB), {
    category: url.searchParams.get("category") ?? undefined,
    q: url.searchParams.get("q") ?? undefined
  });
  return jsonResponse(result);
};
