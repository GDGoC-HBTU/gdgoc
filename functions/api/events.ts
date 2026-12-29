import { json, type PagesContext } from "../_lib/env";
import { mapEventRow, type EventRow } from "../_lib/mappers";

export async function onRequestGet({ env }: PagesContext) {
  const { results } = await env.DB.prepare(
    "SELECT * FROM events ORDER BY sort_order ASC, created_at DESC"
  ).all<EventRow>();
  return json(
    { events: results.map(mapEventRow) },
    200,
    { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" }
  );
}
