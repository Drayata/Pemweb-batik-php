import test from "node:test";
import assert from "node:assert";
import { normalWa, formatWa } from "./wa.js";

test("nomor WhatsApp dinormalkan ke format wa.me", () => {
  assert.equal(normalWa("0896-5287-0706"), "6289652870706");
  assert.equal(normalWa("+62 896 5287 0706"), "6289652870706");
  assert.equal(normalWa("12345"), null);
  assert.equal(normalWa(""), null);
  assert.equal(normalWa(null), null);
  assert.equal(formatWa("6289652870706"), "+62 896-5287-0706");
});
