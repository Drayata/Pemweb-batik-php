import test from "node:test";
import assert from "node:assert";
import { ringkas, jsonLdAman, skemaProduk } from "./seo.js";

const produk = {
  id: 7, nama_batik: "Kain </script><b>", kategori: "Kain Batik", jenis_motif: "Buketan",
  bahan: "Mori", ukuran: "M", harga: 320000, stok: 5, gambar: "a b.jpg", deskripsi: "x",
};

test("ringkas memotong di batas kata", () => {
  assert.equal(ringkas("kain batik"), "kain batik");
  assert.equal(ringkas("kain batik halus", 12), "kain batik…");
  assert.equal(ringkas(null), "");
});

test("skema produk mengikuti stok dan aman disisipkan di <script>", () => {
  assert.equal(skemaProduk(produk).offers.availability, "https://schema.org/InStock");
  assert.equal(skemaProduk({ ...produk, stok: 0 }).offers.availability, "https://schema.org/OutOfStock");
  assert.match(skemaProduk(produk).image, /\/assets\/img\/a%20b\.jpg$/);
  assert.ok(!jsonLdAman(skemaProduk(produk)).includes("<"));
});
