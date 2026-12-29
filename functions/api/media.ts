import { json, type PagesContext } from "../_lib/env";
import { mapMediaRow, type MediaRow } from "../_lib/mappers";

export async function onRequestGet({ env }: PagesContext) {
  const { results } = await env.DB.prepare(
    "SELECT * FROM media_items ORDER BY sort_order ASC, created_at DESC"
  ).all<MediaRow>();

  return json(
    { items: results.map(mapMediaRow) },
    200,
    { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" }
  );
}
