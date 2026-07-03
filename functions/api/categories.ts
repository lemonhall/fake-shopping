import { jsonResponse, success } from "../../src/lib/http";

type Env = { DB: D1Database };

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const { results } = await env.DB.prepare("SELECT id, slug, name, sort_order FROM categories ORDER BY sort_order").all();
  return jsonResponse(success(200, { items: results }));
};
