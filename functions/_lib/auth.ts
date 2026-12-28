import { json, type Env } from "./env";

const COOKIE_NAME = "gdg_admin_session";
const SESSION_TTL_SECONDS = 60 * 5;

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return toHex(digest);
}

async function hmacHex(secret: string, payload: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return toHex(sig);
}

function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get("Cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) {
      return decodeURIComponent(rest.join("="));
    }
  }
  return null;
}

export async function verifyCatchphrase(
  input: string,
  env: Env
): Promise<boolean> {
  if (!env.ADMIN_CATCHPHRASE || !input) return false;
  const [a, b] = await Promise.all([
    sha256Hex(input),
    sha256Hex(env.ADMIN_CATCHPHRASE),
  ]);
  return timingSafeEqual(a, b);
}

export async function createSessionCookie(
  request: Request,
  env: Env
): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `admin.${exp}`;
  const sig = await hmacHex(env.SESSION_SECRET, payload);
  const token = `${payload}.${sig}`;
  const isHttps = new URL(request.url).protocol === "https:";
  return [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    `Max-Age=${SESSION_TTL_SECONDS}`,
    ...(isHttps ? ["Secure"] : []),
  ].join("; ");
}

export function clearSessionCookie(request: Request): string {
  const isHttps = new URL(request.url).protocol === "https:";
  return [
    `${COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    "Max-Age=0",
    ...(isHttps ? ["Secure"] : []),
  ].join("; ");
}

export async function isAuthenticated(
  request: Request,
  env: Env
): Promise<boolean> {
  if (!env.SESSION_SECRET) return false;
  const token = readCookie(request, COOKIE_NAME);
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "admin") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return false;
  }
  const expected = await hmacHex(env.SESSION_SECRET, `${parts[0]}.${parts[1]}`);
  return timingSafeEqual(parts[2], expected);
}

export async function requireAdmin(
  request: Request,
  env: Env
): Promise<Response | null> {
  const ok = await isAuthenticated(request, env);
  if (!ok) {
    return json({ error: "Unauthorized" }, 401);
  }
  return null;
}
