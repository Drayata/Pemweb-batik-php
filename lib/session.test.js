import test from "node:test";
import assert from "node:assert";
import { encode, decode } from "./session.js";

test("cookie sesi valid hanya jika tanda tangan cocok", () => {
  assert.equal(decode(encode("admin")), "admin");
  assert.equal(decode(encode("a.b")), "a.b");
  assert.equal(decode(encode("admin").replace("admin", "owner")), null);
  assert.equal(decode("admin"), null);
  assert.equal(decode(""), null);
  assert.equal(decode(undefined), null);
});
