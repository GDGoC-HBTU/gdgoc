import { requireAdmin } from "../../_lib/auth";
import { json, type PagesContext } from "../../_lib/env";
import { mapTeamRow, type TeamRow } from "../../_lib/mappers";

type TeamPayload = {
  id?: string;
  category?: "leads" | "members" | "design";
  name?: string;
  subtitle?: string;
  initials?: string;
  accentColor?: string;
  linkedinHref?: string;
  image?: string | null;
  sortOrder?: number;
};

function makeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "GD";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function makeMemberId(category: string, name: string): string {
  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${category}-${slug || Date.now()}`;
}

export async function onRequestPost({ request, env }: PagesContext) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;

  let body: TeamPayload;
  try {
    body = (await request.json()) as TeamPayload;
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const category = body.category;
  if (category !== "leads" && category !== "members" && category !== "design") {
    return json({ error: "Invalid category" }, 400);
  }

  const name = String(body.name ?? "").trim();
  const subtitle = String(body.subtitle ?? "").trim();
  const linkedinHref = String(body.linkedinHref ?? "").trim();
  const accentColor = String(body.accentColor ?? "#4285f4").trim();
  const image = body.image ? String(body.image).trim() : null;

  if (!name || !subtitle || !linkedinHref) {
    return json(
      { error: "name, subtitle, and linkedinHref are required" },
      400
    );
  }

  const id = body.id?.trim() || makeMemberId(category, name);
  const initials = body.initials?.trim() || makeInitials(name);

  let sortOrder =
    typeof body.sortOrder === "number" && Number.isFinite(body.sortOrder)
      ? body.sortOrder
      : null;

  if (sortOrder === null) {
    const existing = await env.DB.prepare(
      "SELECT sort_order FROM team_members WHERE id = ?"
    )
      .bind(id)
      .first<{ sort_order: number }>();

    if (existing) {
      sortOrder = existing.sort_order;
    } else {
      const maxRow = await env.DB.prepare(
        "SELECT MAX(sort_order) AS max_order FROM team_members WHERE category = ?"
      )
        .bind(category)
        .first<{ max_order: number | null }>();
      sortOrder = (maxRow?.max_order ?? -1) + 1;
    }
  }

  await env.DB.prepare(
    `INSERT INTO team_members (id, category, name, subtitle, initials, accent_color, linkedin_href, image, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       category = excluded.category,
       name = excluded.name,
       subtitle = excluded.subtitle,
       initials = excluded.initials,
       accent_color = excluded.accent_color,
       linkedin_href = excluded.linkedin_href,
       image = excluded.image,
       sort_order = excluded.sort_order`
  )
    .bind(
      id,
      category,
      name,
      subtitle,
      initials,
      accentColor,
      linkedinHref,
      image,
      sortOrder
    )
    .run();

  const saved = await env.DB.prepare("SELECT * FROM team_members WHERE id = ?")
    .bind(id)
    .first<TeamRow>();

  return json({ member: saved ? mapTeamRow(saved) : null });
}

export async function onRequestDelete({ request, env }: PagesContext) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;

  const id = new URL(request.url).searchParams.get("id")?.trim();
  if (!id) {
    return json({ error: "Missing id" }, 400);
  }

  const existing = await env.DB.prepare(
    "SELECT image FROM team_members WHERE id = ?"
  )
    .bind(id)
    .first<{ image: string | null }>();

  await env.DB.prepare("DELETE FROM team_members WHERE id = ?").bind(id).run();

  if (existing?.image?.startsWith("/api/assets/")) {
    const key = existing.image.slice("/api/assets/".length);
    await env.MEDIA_BUCKET.delete(key);
  }

  return json({ deleted: id });
}
