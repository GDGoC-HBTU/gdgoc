import type { PagesContext } from "../_lib/env";

export async function onRequestGet({
  request,
  env,
  params,
}: PagesContext<{ slug: string }>) {
  const assetResponse = await env.ASSETS.fetch(request);
  if (assetResponse.status !== 404) {
    return assetResponse;
  }

  const slug = String(params.slug || "").trim();
  if (!slug) {
    return assetResponse;
  }

  const exists = await env.DB.prepare(
    "SELECT slug FROM events WHERE slug = ?"
  )
    .bind(slug)
    .first<{ slug: string }>();

  if (!exists) {
    return assetResponse;
  }

  const fallbackUrl = new URL("/events/view.html", request.url);
  const fallback = await env.ASSETS.fetch(fallbackUrl);
  if (fallback.ok) {
    return new Response(fallback.body, {
      status: 200,
      headers: fallback.headers,
    });
  }

  const fallbackDirUrl = new URL("/events/view/index.html", request.url);
  const fallbackDir = await env.ASSETS.fetch(fallbackDirUrl);
  if (fallbackDir.ok) {
    return new Response(fallbackDir.body, {
      status: 200,
      headers: fallbackDir.headers,
    });
  }

  return assetResponse;
}
