import { rupiah } from "./seo.js";

// shortcut: ongkir dihitung 1 kg per 4 potong, ganti dengan berat per produk jika selisihnya terasa.
export const POTONG_PER_KG = 4;

// Isi localStorage bisa rusak atau diubah pengunjung, jadi hanya entri yang utuh yang dipakai.
export function uraikan(teks) {
  try {
    const isi = JSON.parse(teks);
    return Array.isArray(isi)
      ? isi.filter((i) => Number.isInteger(i?.id) && typeof i.ukuran === "string" && Number.isInteger(i.jumlah) && i.jumlah > 0)
      : [];
  } catch {
    return [];
  }
}

const sama = (a, b) => a.id === b.id && a.ukuran === b.ukuran;

// ganti=true menimpa jumlah lama, supaya "Pesan Sekarang" tidak menggandakan barang yang sudah masuk.
export function tambah(isi, item, ganti = false) {
  if (!isi.some((i) => sama(i, item))) return [...isi, item];
  return isi.map((i) => (sama(i, item) ? { ...i, jumlah: ganti ? item.jumlah : i.jumlah + item.jumlah } : i));
}

export const hapus = (isi, item) => isi.filter((i) => !sama(i, item));

// Harga dan stok selalu dari database, bukan dari isi keranjang. Produk yang sudah dihapus dilewati.
export function hitung(isi, produk, tarif) {
  const baris = isi.flatMap((i) => {
    const p = produk.find((p) => p.id === i.id);
    return p ? [{ ...p, ukuran: i.ukuran, jumlah: i.jumlah }] : [];
  });
  const jumlah = baris.reduce((n, b) => n + b.jumlah, 0);
  const subtotal = baris.reduce((n, b) => n + b.harga * b.jumlah, 0);
  const ongkir = tarif ? tarif.biaya * Math.ceil(jumlah / POTONG_PER_KG) : 0;
  // Stok berlaku per produk, jadi ukuran yang berbeda dijumlahkan dulu.
  const kurang = produk.filter((p) => baris.reduce((n, b) => n + (b.id === p.id ? b.jumlah : 0), 0) > p.stok);
  return { baris, jumlah, subtotal, ongkir, total: subtotal + ongkir, kurang };
}

export function pesanPesanan({ baris, subtotal, ongkir, total }, { nama, alamat, wilayah, bayar }) {
  return [
    "Halo Admin Pesona Batik Pekalongan, saya ingin memesan:",
    ...baris.map((b, i) => `${i + 1}. ${b.nama_batik}, ukuran ${b.ukuran}, ${b.jumlah} pcs: ${rupiah(b.harga * b.jumlah)}`),
    "",
    `Subtotal: ${rupiah(subtotal)}`,
    ...(wilayah ? [`Estimasi ongkir (${wilayah}): ${rupiah(ongkir)}`, `Estimasi total: ${rupiah(total)}`] : []),
    `Pembayaran: ${bayar}`,
    "",
    `Atas nama: ${nama}`,
    `Alamat: ${alamat}`,
    "Apakah stok masih tersedia?",
  ].join("\n");
}
