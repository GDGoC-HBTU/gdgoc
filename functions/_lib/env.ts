export type D1PreparedStatement = {
  bind: (...values: unknown[]) => D1PreparedStatement;
  all: <T = Record<string, unknown>>() => Promise<{ results: T[] }>;
  first: <T = Record<string, unknown>>() => Promise<T | null>;
  run: () => Promise<{ success: boolean; meta: { changes?: number } }>;
};

export type D1Database = {
  prepare: (query: string) => D1PreparedStatement;
  batch: (statements: D1PreparedStatement[]) => Promise<unknown[]>;
};

export type R2ObjectBody = {
  body: ReadableStream;
  httpMetadata?: { contentType?: string };
  httpEtag?: string;
};

export type R2Bucket = {
  get: (key: string) => Promise<R2ObjectBody | null>;
  put: (
    key: string,
    value: ArrayBuffer | ReadableStream | string,
    options?: { httpMetadata?: { contentType?: string } }
  ) => Promise<unknown>;
  delete: (key: string) => Promise<void>;
};

export type Env = {
  DB: D1Database;
  MEDIA_BUCKET: R2Bucket;
  ADMIN_CATCHPHRASE: string;
  SESSION_SECRET: string;
  ASSETS: { fetch: (input: Request | URL | string) => Promise<Response> };
};

export type PagesContext<Params extends Record<string, string | string[]> = Record<string, string>> = {
  request: Request;
  env: Env;
  params: Params;
  next: () => Promise<Response>;
  waitUntil: (promise: Promise<unknown>) => void;
};

export function json(
  data: unknown,
  status = 200,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}
