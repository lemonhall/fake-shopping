import { createD1CommerceStore } from "../../../src/lib/d1-commerce-store";
import { failure, jsonResponse, success } from "../../../src/lib/http";

type Env = { DB: D1Database };

export const onRequestGet: PagesFunction<Env> = async ({ params, env }) => {
  const product = await createD1CommerceStore(env.DB).findProductBySlug(String(params.slug));
  return jsonResponse(product ? success(200, product) : failure(404, "product_not_found", "Product was not found."));
};
