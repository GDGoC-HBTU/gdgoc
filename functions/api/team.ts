import { json, type PagesContext } from "../_lib/env";
import { CATEGORY_META, mapTeamRow, type TeamRow } from "../_lib/mappers";

export async function onRequestGet({ env }: PagesContext) {
  const { results } = await env.DB.prepare(
    "SELECT * FROM team_members ORDER BY sort_order ASC, name ASC"
  ).all<TeamRow>();

  const categories = CATEGORY_META.map((cat) => ({
    id: cat.id,
    href: cat.href,
    label: cat.label,
    members: results
      .filter((row) => row.category === cat.id)
      .map(mapTeamRow),
  }));

  return json(
    { categories },
    200,
    { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" }
  );
}
