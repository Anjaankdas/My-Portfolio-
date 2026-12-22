import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Minimal D1 typing (avoids a @cloudflare/workers-types dependency)
 * plus guarded access to the Cloudflare bindings.
 *
 * Every accessor returns null when bindings are unavailable (local
 * `next build`/`next dev` without wrangler, or before the D1 binding
 * is deployed) so callers can fall back to static content.
 */

export interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
}

export interface D1Like {
  prepare(sql: string): D1Statement;
  batch(statements: D1Statement[]): Promise<unknown>;
}

type EnvLike = {
  DB?: D1Like;
  ADMIN_SETUP_CODE?: string;
};

async function getEnv(): Promise<EnvLike | null> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return env as unknown as EnvLike;
  } catch {
    return null;
  }
}

export async function getDb(): Promise<D1Like | null> {
  const env = await getEnv();
  return env?.DB ?? null;
}

/** One-time first-setup code, set by Anjan as a Worker secret. */
export async function getSetupCode(): Promise<string | null> {
  const env = await getEnv();
  const code = env?.ADMIN_SETUP_CODE;
  return typeof code === "string" && code.length >= 8 ? code : null;
}

export const nowIso = () => new Date().toISOString();
