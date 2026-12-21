import test from "node:test";
import assert from "node:assert";
import { hashPassword, cekPassword } from "./password.js";

test("password ter-hash dan password lama teks biasa sama-sama bisa dicek", () => {
  const tersimpan = hashPassword("rahasia-baru");
  assert.ok(!tersimpan.includes("rahasia-baru"));
  assert.equal(cekPassword("rahasia-baru", tersimpan), true);
  assert.equal(cekPassword("salah", tersimpan), false);
  assert.equal(cekPassword(tersimpan, tersimpan), false);
  assert.equal(cekPassword("admin123", "admin123"), true);
  assert.equal(cekPassword("salah", "admin123"), false);
});
