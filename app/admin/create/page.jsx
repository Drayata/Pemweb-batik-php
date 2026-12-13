import ProductForm from "../../../components/ProductForm.jsx";
import { requireAdmin } from "../../../lib/auth.js";
import { createProduk } from "../actions.js";

export const metadata = { title: "Tambah Produk Batik — Pesona Batik Pekalongan" };

export default async function Create() {
  await requireAdmin();
  return <ProductForm action={createProduk} eyebrow="Formulir Tambah Data" judul="Tambah Koleksi Batik" tombol="Simpan Produk Batik" />;
}
