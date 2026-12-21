import crypto from "node:crypto";

const hash = (password, salt) => crypto.scryptSync(password, salt, 64);

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  return `scrypt:${salt}:${hash(password, salt).toString("hex")}`;
}

export function cekPassword(password, tersimpan) {
  const [skema, salt, hex] = tersimpan.split(":");
  // Akun bawaan database.sql masih teks biasa sampai pemilik mengganti password.
  if (skema !== "scrypt") return password === tersimpan;
  return crypto.timingSafeEqual(hash(password, salt), Buffer.from(hex, "hex"));
}
