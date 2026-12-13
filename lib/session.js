import crypto from "node:crypto";

// Pengganti $_SESSION['username']: username disimpan di cookie yang ditandatangani HMAC.
// Tanpa SESSION_SECRET, secret acak dibuat saat server start (login hilang tiap restart).
const SECRET = (globalThis.__batikSecret ??=
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"));

const sign = (value) =>
  crypto.createHmac("sha256", SECRET).update(value).digest("base64url");

export const encode = (username) => username + "." + sign(username);

export function decode(cookie) {
  const i = cookie ? cookie.lastIndexOf(".") : -1;
  if (i < 1) return null;
  const username = cookie.slice(0, i);
  const sig = Buffer.from(cookie.slice(i + 1));
  const good = Buffer.from(sign(username));
  return sig.length === good.length && crypto.timingSafeEqual(sig, good) ? username : null;
}
