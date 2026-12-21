import test from "node:test";
import assert from "node:assert";
import { hapus, hitung, pesanPesanan, tambah, uraikan } from "./keranjang.js";
import { bacaTarif, baris, barisSah } from "./teks.js";

const produk = [
  { id: 1, nama_batik: "Kemeja", harga: 275000, stok: 3 },
  { id: 2, nama_batik: "Kain", harga: 100000, stok: 0 },
];
const L = { id: 1, ukuran: "L", jumlah: 2 };

test("isi localStorage yang rusak tidak menggagalkan halaman", () => {
  assert.deepEqual(uraikan(null), []);
  assert.deepEqual(uraikan("{bukan json"), []);
  assert.deepEqual(uraikan('{"id":1}'), []);
  assert.deepEqual(uraikan(JSON.stringify([L, null, { ...L, jumlah: -1 }, { ...L, id: "1" }])), [L]);
});

test("barang sama digabung, ukuran berbeda dipisah", () => {
  assert.deepEqual(tambah([L], L), [{ ...L, jumlah: 4 }]);
  assert.deepEqual(tambah([L], { ...L, jumlah: 1 }, true), [{ ...L, jumlah: 1 }]);
  const dua = tambah([L], { ...L, ukuran: "XL" });
  assert.equal(dua.length, 2);
  assert.deepEqual(hapus(dua, L), [{ ...L, ukuran: "XL" }]);
});

test("total memakai harga database dan ongkir per kilogram", () => {
  const tarif = { biaya: 20000 };
  assert.equal(hitung([L], produk).total, 550000);
  assert.equal(hitung([L], produk, tarif).total, 570000);
  assert.equal(hitung([{ ...L, jumlah: 5 }], produk, tarif).ongkir, 40000);
  assert.equal(hitung([{ ...L, id: 99 }], produk, tarif).total, 0);
});

test("stok diperiksa per produk, bukan per ukuran", () => {
  assert.deepEqual(hitung([L], produk).kurang, []);
  assert.deepEqual(hitung([L, { ...L, ukuran: "XL" }], produk).kurang.map((p) => p.id), [1]);
  assert.deepEqual(hitung([{ id: 2, ukuran: "M", jumlah: 1 }], produk).kurang.map((p) => p.id), [2]);
});

test("pesan WhatsApp memuat barang, total, dan pembayaran", () => {
  const data = { nama: "Rani", alamat: "Jl. A", bayar: "QRIS" };
  const pesan = pesanPesanan(hitung([L], produk, { biaya: 20000 }), { ...data, wilayah: "Pulau Jawa" });
  assert.match(pesan, /1\. Kemeja, ukuran L, 2 pcs: Rp 550\.000/);
  assert.match(pesan, /Estimasi total: Rp 570\.000/);
  assert.match(pesan, /Pembayaran: QRIS/);
  assert.doesNotMatch(pesanPesanan(hitung([L], produk), data), /ongkir/);
});

test("pengaturan daftar dibaca per baris dan formatnya diperiksa", () => {
  assert.deepEqual(baris("a | b\n\n c|d "), [["a", "b"], ["c", "d"]]);
  assert.deepEqual(bacaTarif("Pulau Jawa | 20.000 | 2 hari"), [{ wilayah: "Pulau Jawa", biaya: 20000, lama: "2 hari" }]);
  assert.ok(barisSah("", 3, 1));
  assert.ok(barisSah("Jawa | 20000 | 2 hari", 3, 1));
  assert.ok(!barisSah("Jawa | 20rb | 2 hari", 3, 1));
  assert.ok(!barisSah("Jawa | 20000", 3, 1));
});
