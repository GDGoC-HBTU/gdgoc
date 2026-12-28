import type { PagesContext } from "../../_lib/env";

export async function onRequestGet({
  env,
  params,
}: PagesContext<{ key: string | string[] }>) {
  const key = Array.isArray(params.key)
    ? params.key.join("/")
    : String(params.key || "");
  if (!key || key.includes("..")) {
    return new Response("Bad Request", { status: 400 });
  }
  const object = await env.MEDIA_BUCKET.get(key);
  if (!object) {
    return new Response("Not Found", { status: 404 });
  }
  const headers = new Headers();
  headers.set(
    "Content-Type",
    object.httpMetadata?.contentType || "image/webp"
  );
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  if (object.httpEtag) {
    headers.set("ETag", object.httpEtag);
  }
  return new Response(object.body, { status: 200, headers });
}
