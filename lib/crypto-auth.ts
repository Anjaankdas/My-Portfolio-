/**
 * Pure WebCrypto helpers for the admin CMS (no Next/Cloudflare imports,
 * so they can be unit-tested with plain Node).
 *
 * - Passwords: PBKDF2-HMAC-SHA256, random 16-byte salt.
 *   Iterations are tuned for the Workers Free CPU budget; the count is
 *   stored per-credential so it can be raised later.
 * - Sessions: HMAC-SHA256 signed token carrying expiry, the credential
 *   session_version (for revocation), and a per-session CSRF token.
 */

export const PBKDF2_ITERATIONS = 100_000;
export const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60;

const enc = new TextEncoder();
const dec = new TextDecoder();

export function bytesToBase64(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

export function base64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  return bytesToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(s: string): Uint8Array {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4);
  return base64ToBytes(b64);
}

export function randomBytes(n: number): Uint8Array {
  const out = new Uint8Array(n);
  crypto.getRandomValues(out);
  return out;
}

export function randomToken(bytes = 32): string {
  return bytesToBase64Url(randomBytes(bytes));
}

/** Constant-time comparison for equal-length strings. */
export function timingSafeEqual(a: string, b: string): boolean {
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) diff |= ab[i] ^ bb[i];
  return diff === 0;
}

async function pbkdf2(password: string, salt: Uint8Array, iterations: number): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: salt as BufferSource, iterations },
    key,
    256
  );
  return new Uint8Array(bits);
}

export type PasswordRecord = { hash: string; salt: string; iterations: number };

export async function hashPassword(password: string): Promise<PasswordRecord> {
  const salt = randomBytes(16);
  const hash = await pbkdf2(password, salt, PBKDF2_ITERATIONS);
  return { hash: bytesToBase64(hash), salt: bytesToBase64(salt), iterations: PBKDF2_ITERATIONS };
}

export async function verifyPassword(password: string, record: PasswordRecord): Promise<boolean> {
  const hash = await pbkdf2(password, base64ToBytes(record.salt), record.iterations);
  return timingSafeEqual(bytesToBase64(hash), record.hash);
}

// ------------------------------------------------------------------
// Session tokens
// ------------------------------------------------------------------

export type SessionPayload = {
  /** credential session_version at issue time */
  v: number;
  /** expiry, unix seconds */
  exp: number;
  /** per-session CSRF token */
  csrf: string;
};

async function hmacKey(signingKeyB64: string): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", base64ToBytes(signingKeyB64) as BufferSource, { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);
}

export async function createSessionToken(signingKeyB64: string, sessionVersion: number): Promise<string> {
  const payload: SessionPayload = {
    v: sessionVersion,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    csrf: randomToken(24),
  };
  const body = bytesToBase64Url(enc.encode(JSON.stringify(payload)));
  const key = await hmacKey(signingKeyB64);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(body)));
  return `${body}.${bytesToBase64Url(sig)}`;
}

export async function verifySessionToken(
  token: string,
  signingKeyB64: string,
  expectedVersion: number
): Promise<SessionPayload | null> {
  const [body, sig, ...rest] = token.split(".");
  if (!body || !sig || rest.length) return null;
  try {
    const key = await hmacKey(signingKeyB64);
    const ok = await crypto.subtle.verify("HMAC", key, base64UrlToBytes(sig) as BufferSource, enc.encode(body));
    if (!ok) return null;
    const payload = JSON.parse(dec.decode(base64UrlToBytes(body))) as SessionPayload;
    if (typeof payload.exp !== "number" || payload.exp < Math.floor(Date.now() / 1000)) return null;
    if (payload.v !== expectedVersion) return null;
    if (typeof payload.csrf !== "string" || !payload.csrf) return null;
    return payload;
  } catch {
    return null;
  }
}
