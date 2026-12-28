import {
  clearSessionCookie,
  createSessionCookie,
  isAuthenticated,
  verifyCatchphrase,
} from "../../_lib/auth";
import { json, type PagesContext } from "../../_lib/env";

export async function onRequestGet({ request, env }: PagesContext) {
  const authenticated = await isAuthenticated(request, env);
  if (!authenticated) {
    return json({ authenticated: false });
  }
  const cookie = await createSessionCookie(request, env);
  return json({ authenticated: true }, 200, { "Set-Cookie": cookie });
}

export async function onRequestPost({ request, env }: PagesContext) {
  let body: { catchphrase?: string } = {};
  try {
    body = (await request.json()) as { catchphrase?: string };
  } catch {
    return json({ error: "Invalid request" }, 400);
  }

  const ok = await verifyCatchphrase(String(body.catchphrase ?? ""), env);
  if (!ok) {
    return json({ error: "Invalid catchphrase" }, 401);
  }

  const cookie = await createSessionCookie(request, env);
  return json({ authenticated: true }, 200, { "Set-Cookie": cookie });
}

export async function onRequestDelete({ request }: PagesContext) {
  return json({ authenticated: false }, 200, {
    "Set-Cookie": clearSessionCookie(request),
  });
}
