import { requireAdmin } from "../../_lib/auth";
import { json, type PagesContext } from "../../_lib/env";

const ALLOWED_FOLDERS = new Set(["events", "team", "media"]);
const ALLOWED_TYPES = new Map<string, string>([
  ["image/webp", "webp"],
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/avif", "avif"],
]);
const MAX_BYTES = 5 * 1024 * 1024;

export async function onRequestPost({ request, env }: PagesContext) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "Invalid multipart form data" }, 400);
  }

  const file = form.get("file");
  const folderRaw = String(form.get("folder") ?? "media").trim();
  const folder = ALLOWED_FOLDERS.has(folderRaw) ? folderRaw : "media";

  if (!(file instanceof File)) {
    return json({ error: "Missing file" }, 400);
  }

  const ext = ALLOWED_TYPES.get(file.type);
  if (!ext) {
    return json({ error: "Unsupported image type" }, 400);
  }

  if (file.size <= 0 || file.size > MAX_BYTES) {
    return json({ error: "Image must be under 5 MB" }, 400);
  }

  const key = `${folder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const buffer = await file.arrayBuffer();

  await env.MEDIA_BUCKET.put(key, buffer, {
    httpMetadata: { contentType: file.type },
  });

  return json({
    key,
    url: `/api/assets/${key}`,
  });
}
