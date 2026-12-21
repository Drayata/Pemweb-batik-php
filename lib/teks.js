export const TEKNIK = ["Tulis", "Cap", "Kombinasi"];

// Pengaturan berbentuk daftar: satu entri per baris, kolom dipisah "|".
export const baris = (teks) =>
  String(teks ?? "")
    .split("\n")
    .filter((b) => b.trim())
    .map((b) => b.split("|").map((k) => k.trim()));

// kolomAngka: indeks kolom yang harus berupa rupiah, misalnya 20000 atau 20.000.
export const barisSah = (teks, kolom, kolomAngka) =>
  baris(teks).every(
    (b) => b.length === kolom && b.every(Boolean) && (kolomAngka === undefined || /^\d[\d.]*$/.test(b[kolomAngka]))
  );

export const bacaTarif = (teks) =>
  baris(teks).map(([wilayah, biaya, lama]) => ({ wilayah, biaya: Number(biaya.replace(/\./g, "")), lama }));

// Jumlah kolom tiap pengaturan daftar, dipakai form admin dan pemeriksaan di server.
export const DAFTAR = {
  testimoni: [3],
  klien: [1],
  ongkir: [3, 1],
  panduan_ukuran: [4],
};

// Kolom ukuran di database: "M, L, XL".
export const daftarUkuran = (teks) => teks.split(",").map((u) => u.trim()).filter(Boolean);
