import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDb, getSetupCode, nowIso, type D1Like } from "./db";
import {
  bytesToBase64,
  createSessionToken,
  hashPassword,
  randomBytes,
  timingSafeEqual,
  verifyPassword,
  verifySessionToken,
  SESSION_TTL_SECONDS,
} from "./crypto-auth";

/**
 * Single-admin authentication for /admin.
 *
 * Credential lives in D1 `admin_auth` (PBKDF2 hash only). The session
 * signing key is generated at setup and stored in `settings_kv`;
 * bumping `session_version` revokes every issued session.
 */

export const SESSION_COOKIE = "admin_session";

export type AdminAuthRow = {
  email: string;
  password_hash: string;
  salt: string;
  iterations: number;
  session_version: number;
};

export async function getAdminAuth(db: D1Like): Promise<AdminAuthRow | null> {
  return db
    .prepare("SELECT email, password_hash, salt, iterations, session_version FROM admin_auth WHERE id = 1")
    .first<AdminAuthRow>();
}

async function getSigningKey(db: D1Like): Promise<string | null> {
  const row = await db
    .prepare("SELECT value FROM settings_kv WHERE key = 'session_signing_key'")
    .first<{ value: string }>();
  return row?.value ?? null;
}

/**
 * First-time setup is available only while no credential exists AND
 * Anjan has set the ADMIN_SETUP_CODE Worker secret. After setup he
 * deletes the secret; setup then stays permanently disabled.
 */
export async function isSetupAvailable(): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  try {
    if (await getAdminAuth(db)) return false;
  } catch {
    return false; // tables not migrated yet
  }
  return (await getSetupCode()) !== null;
}

export async function createAdmin(email: string, password: string, setupCode: string): Promise<string | null> {
  const db = await getDb();
  if (!db) return "Database is not available.";
  const expected = await getSetupCode();
  if (!expected || !timingSafeEqual(setupCode, expected)) return "Invalid setup code.";
  if (await getAdminAuth(db)) return "Admin account already exists.";
  const record = await hashPassword(password);
  const signingKey = bytesToBase64(randomBytes(32));
  await db.batch([
    db
      .prepare(
        "INSERT INTO admin_auth (id, email, password_hash, salt, iterations, session_version, created_at) VALUES (1, ?, ?, ?, ?, 1, ?)"
      )
      .bind(email.toLowerCase(), record.hash, record.salt, record.iterations, nowIso()),
    db
      .prepare("INSERT INTO settings_kv (key, value) VALUES ('session_signing_key', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value")
      .bind(signingKey),
  ]);
  return null;
}

export type Session = { email: string; csrf: string };

export async function getSession(): Promise<Session | null> {
  const db = await getDb();
  if (!db) return null;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const auth = await getAdminAuth(db);
    const key = await getSigningKey(db);
    if (!auth || !key) return null;
    const payload = await verifySessionToken(token, key, auth.session_version);
    if (!payload) return null;
    return { email: auth.email, csrf: payload.csrf };
  } catch {
    return null;
  }
}

export async function requireAdmin(): Promise<Session> {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return session;
}

async function issueSessionCookie(db: D1Like, auth: AdminAuthRow): Promise<void> {
  const key = await getSigningKey(db);
  if (!key) throw new Error("signing key missing");
  const token = await createSessionToken(key, auth.session_version);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, "", { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 0 });
}

async function clientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("cf-connecting-ip") ||
    (h.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "unknown"
  );
}

const MAX_FAILURES = 5;
const WINDOW_MINUTES = 15;

/** Returns an error string, or null on success (session cookie set). */
export async function attemptLogin(email: string, password: string): Promise<string | null> {
  const db = await getDb();
  if (!db) return "Database is not available.";
  const ip = await clientIp();
  const normalized = email.trim().toLowerCase();
  const since = new Date(Date.now() - WINDOW_MINUTES * 60_000).toISOString();
  const failures = await db
    .prepare(
      "SELECT COUNT(*) AS n FROM login_attempts WHERE success = 0 AND created_at >= ? AND (ip = ? OR email = ?)"
    )
    .bind(since, ip, normalized)
    .first<{ n: number }>();
  if ((failures?.n ?? 0) >= MAX_FAILURES) {
    return "Too many failed attempts. Try again in 15 minutes.";
  }
  const auth = await getAdminAuth(db);
  // Always run a verify (against a dummy record if needed) so timing
  // does not reveal whether the email exists.
  const record = auth
    ? { hash: auth.password_hash, salt: auth.salt, iterations: auth.iterations }
    : { hash: bytesToBase64(randomBytes(32)), salt: bytesToBase64(randomBytes(16)), iterations: 100_000 };
  const passwordOk = await verifyPassword(password, record);
  const ok = Boolean(auth) && normalized === auth!.email && passwordOk;
  await db
    .prepare("INSERT INTO login_attempts (ip, email, success, created_at) VALUES (?, ?, ?, ?)")
    .bind(ip, normalized, ok ? 1 : 0, nowIso())
    .run();
  if (!ok) return "Invalid email or password.";
  await issueSessionCookie(db, auth!);
  return null;
}

export async function changePassword(current: string, next: string): Promise<string | null> {
  const db = await getDb();
  if (!db) return "Database is not available.";
  const auth = await getAdminAuth(db);
  if (!auth) return "No admin account.";
  const ok = await verifyPassword(current, { hash: auth.password_hash, salt: auth.salt, iterations: auth.iterations });
  if (!ok) return "Current password is incorrect.";
  const record = await hashPassword(next);
  // Rotate signing key + bump version: every other session dies.
  const signingKey = bytesToBase64(randomBytes(32));
  await db.batch([
    db
      .prepare("UPDATE admin_auth SET password_hash = ?, salt = ?, iterations = ?, session_version = session_version + 1 WHERE id = 1")
      .bind(record.hash, record.salt, record.iterations),
    db.prepare("UPDATE settings_kv SET value = ? WHERE key = 'session_signing_key'").bind(signingKey),
  ]);
  const updated = await getAdminAuth(db);
  if (updated) await issueSessionCookie(db, updated);
  return null;
}

/**
 * CSRF guard for mutations: same-origin check plus the per-session
 * token submitted as a hidden form field.
 */
export async function verifyCsrf(formData: FormData, session: Session): Promise<boolean> {
  const h = await headers();
  const origin = h.get("origin");
  const host = h.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return false;
    } catch {
      return false;
    }
  }
  const token = formData.get("csrf");
  return typeof token === "string" && timingSafeEqual(token, session.csrf);
}
