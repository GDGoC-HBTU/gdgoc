import type { PagesContext } from "../../_lib/env";

type CloudflareCacheStorage = CacheStorage & { readonly default?: Cache };

export async function onRequestGet({
  request,
  env,
  params,
  waitUntil,
}: PagesContext<{ key: string | string[] }>) {
  const key = Array.isArray(params.key)
    ? params.key.join("/")
    : String(params.key || "");
  if (!key || key.includes("..")) {
    return new Response("Bad Request", { status: 400 });
  }

  const edgeCache = (caches as CloudflareCacheStorage).default;
  const cacheKey = new Request(new URL(request.url).toString(), {
    method: "GET",
  });

  if (edgeCache) {
    const cached = await edgeCache.match(cacheKey);
    if (cached) {
      return cached;
    }
  }

  const object = await env.MEDIA_BUCKET.get(key);
  if (!object) {
    return new Response("Not Found", { status: 404 });
  }

  const etag = object.httpEtag;
  const ifNoneMatch = request.headers.get("If-None-Match");
  if (etag && ifNoneMatch && ifNoneMatch === etag) {
    return new Response(null, {
      status: 304,
      headers: {
        ETag: etag,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  const headers = new Headers();
  headers.set(
    "Content-Type",
    object.httpMetadata?.contentType || "image/webp"
  );
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  if (etag) {
    headers.set("ETag", etag);
  }

  const response = new Response(object.body, { status: 200, headers });

  if (edgeCache) {
    waitUntil(edgeCache.put(cacheKey, response.clone()));
  }

  return response;
}
