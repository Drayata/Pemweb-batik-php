import { cache } from "react";
import { query } from "./db.js";

// Nilai awal sampai pemilik menyimpan /admin/pengaturan. Kolom kosong tidak ditampilkan di situs.
// Ongkir, minimal order, lama produksi, dan ukuran di bawah ini contoh: pemilik harus memastikan angkanya.
const BAWAAN = {
  whatsapp: "6289652870706",
  email: "",
  instagram: "",
  alamat: "Kampung Batik Kauman, Jl. Hayam Wuruk No. 48, Kota Pekalongan, Jawa Tengah 51127",
  jam_buka: "Setiap hari, 08.00 – 20.00 WIB",
  pengiriman: "",
  retur: "",
  cerita: "",
  batikmark: "",
  testimoni: "",
  klien: "",
  minimal_order: "20 potong per desain",
  lama_produksi: "Batik cap sekitar 3–5 minggu, batik tulis sekitar 2–4 bulan",
  ongkir: [
    "Pulau Jawa | 20000 | 2–4 hari",
    "Sumatra & Bali | 35000 | 3–6 hari",
    "Kalimantan & Sulawesi | 45000 | 4–7 hari",
    "Nusa Tenggara, Maluku & Papua | 85000 | 5–10 hari",
  ].join("\n"),
  panduan_ukuran: [
    "Kemeja Pria | M | 106 | 72",
    "Kemeja Pria | L | 112 | 74",
    "Kemeja Pria | XL | 118 | 76",
    "Blouse Wanita | M | 96 | 64",
    "Blouse Wanita | L | 102 | 66",
    "Blouse Wanita | XL | 108 | 68",
  ].join("\n"),
};

export const getToko = cache(async () => {
  try {
    const rows = await query("SELECT kunci, nilai FROM pengaturan");
    return { ...BAWAAN, ...Object.fromEntries(rows.map((r) => [r.kunci, r.nilai])) };
  } catch (e) {
    if (e.code === "ER_NO_SUCH_TABLE") return BAWAAN; // database lama, tabel pengaturan belum dibuat
    throw e;
  }
});
