import { json, type PagesContext } from "../../_lib/env";
import { mapEventRow, type EventRow } from "../../_lib/mappers";

export async function onRequestGet({
  env,
  params,
}: PagesContext<{ slug: string }>) {
  const slug = String(params.slug || "").trim();
  if (!slug) {
    return json({ error: "Missing slug" }, 400);
  }
  const row = await env.DB.prepare("SELECT * FROM events WHERE slug = ?")
    .bind(slug)
    .first<EventRow>();
  if (!row) {
    return json({ error: "Not found" }, 404);
  }
  return json(
    { event: mapEventRow(row) },
    200,
    { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" }
  );
}
