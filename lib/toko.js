import { cache } from "react";
import { query } from "./db.js";

// Nilai awal sampai pemilik menyimpan /admin/pengaturan. Kolom kosong tidak ditampilkan di situs.
const BAWAAN = {
  whatsapp: "6289652870706",
  email: "",
  instagram: "",
  alamat: "Kampung Batik Kauman, Jl. Hayam Wuruk No. 48, Kota Pekalongan, Jawa Tengah 51127",
  jam_buka: "Setiap hari, 08.00 – 20.00 WIB",
  pengiriman: "",
  retur: "",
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
