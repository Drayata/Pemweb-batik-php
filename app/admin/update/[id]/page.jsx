import { redirect } from "next/navigation";
import ProductForm from "../../../../components/ProductForm.jsx";
import { requireAdmin } from "../../../../lib/auth.js";
import { query } from "../../../../lib/db.js";
import { updateProduk } from "../../actions.js";

export const metadata = { title: "Edit Produk Batik — Pesona Batik Pekalongan" };

export default async function Update({ params }) {
  await requireAdmin();
  const [data] = await query("SELECT * FROM produk WHERE id=?", [Number((await params).id)]);
  if (!data) redirect("/admin");
  return <ProductForm action={updateProduk} data={data} eyebrow="Perbarui Data Produk" judul="Edit Koleksi Batik" tombol="Update Data Batik" />;
}
