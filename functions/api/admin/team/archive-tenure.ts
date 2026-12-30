import { requireAdmin } from "../../../_lib/auth";
import { json, type D1PreparedStatement, type PagesContext } from "../../../_lib/env";
import type { TeamRow } from "../../../_lib/mappers";

type LeadOverride = {
  id: string;
  role?: string;
  branch?: string;
};

type ArchiveTenurePayload = {
  cohort?: string;
  announcementUrl?: string | null;
  leadOverrides?: LeadOverride[];
};

function makeArchiveId(cohort: string, name: string, index: number): string {
  const cleanCohort = cohort
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const cleanName = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `archive-${cleanCohort}-${cleanName || index}`;
}

export async function onRequestPost({ request, env }: PagesContext) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;

  let body: ArchiveTenurePayload;
  try {
    body = (await request.json()) as ArchiveTenurePayload;
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const cohort = String(body.cohort ?? "").trim();
  if (!cohort || !/^[a-zA-Z0-9][a-zA-Z0-9-]{1,20}$/.test(cohort)) {
    return json(
      { error: "Enter a valid cohort year (e.g. 2026-27)" },
      400
    );
  }

  const announcementUrl = body.announcementUrl
    ? String(body.announcementUrl).trim()
    : null;

  const existingCohort = await env.DB.prepare(
    "SELECT COUNT(*) AS cnt FROM past_team_members WHERE cohort = ?"
  )
    .bind(cohort)
    .first<{ cnt: number }>();

  if ((existingCohort?.cnt ?? 0) > 0) {
    return json(
      {
        error: `Cohort "${cohort}" already exists in Past Teams. Choose another year or edit that cohort directly.`,
      },
      409
    );
  }

  const { results: currentRows } = await env.DB.prepare(
    "SELECT * FROM team_members ORDER BY category ASC, sort_order ASC, name ASC"
  ).all<TeamRow>();

  const leads = currentRows.filter((row) => row.category === "leads");
  const nonLeads = currentRows.filter((row) => row.category !== "leads");

  if (leads.length === 0) {
    return json(
      { error: "There are no current Leads to move to the archive." },
      400
    );
  }

  const overrideMap = new Map<string, LeadOverride>();
  if (Array.isArray(body.leadOverrides)) {
    for (const item of body.leadOverrides) {
      if (item && typeof item.id === "string") {
        overrideMap.set(item.id, item);
      }
    }
  }

  const usedIds = new Set<string>();
  const statements: D1PreparedStatement[] = [];
  const archivedImages = new Set<string>();

  leads.forEach((lead, index) => {
    let id = makeArchiveId(cohort, lead.name, index);
    if (usedIds.has(id)) {
      id = `${id}-${index + 1}`;
    }
    usedIds.add(id);

    const override = overrideMap.get(lead.id);
    const role = override?.role?.trim() || lead.subtitle;
    const branch = override?.branch?.trim() || "";
    const image = lead.image?.trim() || "";

    if (image) {
      archivedImages.add(image);
    }

    statements.push(
      env.DB.prepare(
        `INSERT INTO past_team_members (
           id, cohort, name, role, branch, image, linkedin_href, slide, announcement_url, accent_color, sort_order
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        id,
        cohort,
        lead.name,
        role,
        branch,
        image,
        lead.linkedin_href ?? "",
        null,
        announcementUrl,
        lead.accent_color || "#4285f4",
        index
      )
    );
  });

  // Remove the entire current team (leads have been copied to archive; non-leads are discarded)
  statements.push(env.DB.prepare("DELETE FROM team_members"));

  await env.DB.batch(statements);

  // Clean up R2 images only for deleted non-lead members (never for archived leads)
  const keysToDelete = new Set<string>();
  for (const member of nonLeads) {
    if (
      member.image?.startsWith("/api/assets/") &&
      !archivedImages.has(member.image)
    ) {
      const stillReferenced = await env.DB.prepare(
        "SELECT 1 FROM past_team_members WHERE image = ? LIMIT 1"
      )
        .bind(member.image)
        .first();
      if (!stillReferenced) {
        keysToDelete.add(member.image.slice("/api/assets/".length));
      }
    }
  }

  for (const key of keysToDelete) {
    await env.MEDIA_BUCKET.delete(key);
  }

  return json({
    cohort,
    archivedLeads: leads.length,
    deletedNonLeads: nonLeads.length,
  });
}
