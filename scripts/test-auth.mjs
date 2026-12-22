// Unit checks for lib/crypto-auth.ts (pure WebCrypto).
// Run: node scripts/test-auth.mjs   (Node >= 22 strips TS types)
import assert from "node:assert";
import {
  bytesToBase64,
  createSessionToken,
  hashPassword,
  randomBytes,
  timingSafeEqual,
  verifyPassword,
  verifySessionToken,
} from "../lib/crypto-auth.ts";

const record = await hashPassword("correct horse battery staple");
assert.equal(await verifyPassword("correct horse battery staple", record), true);
assert.equal(await verifyPassword("wrong password", record), false);
assert.ok(record.iterations >= 100_000);

const key = bytesToBase64(randomBytes(32));
const token = await createSessionToken(key, 3);
const payload = await verifySessionToken(token, key, 3);
assert.ok(payload && payload.csrf.length > 10, "valid session verifies");
assert.equal(await verifySessionToken(token, key, 4), null, "revoked version rejected");
assert.equal(await verifySessionToken(token + "x", key, 3), null, "tampered token rejected");
assert.equal(
  await verifySessionToken(token, bytesToBase64(randomBytes(32)), 3),
  null,
  "wrong signing key rejected"
);

assert.equal(timingSafeEqual("abc", "abc"), true);
assert.equal(timingSafeEqual("abc", "abd"), false);
assert.equal(timingSafeEqual("abc", "abcd"), false);

console.log("crypto-auth tests passed");
