"use server";
// Pengganti proses POST di login.php, create.php, update.php, delete.php, admin_index.php.
import fs from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { query } from "../../lib/db.js";
import { encode } from "../../lib/session.js";
import { requireAdmin } from "../../lib/auth.js";

const IMG_DIR = path.join(process.cwd(), "assets/img");
const IMG_EXT = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

// Pengganti move_uploaded_file(): simpan ke assets/img dengan nama file asli.
async function simpanGambar(file, namaTujuan) {
  if (!file || !file.size) return null;
  const nama = namaTujuan || path.basename(file.name);
  if (!IMG_EXT.includes(path.extname(nama).toLowerCase())) {
    throw new Error("Format foto harus jpg, jpeg, png, webp, atau gif.");
  }
  await fs.writeFile(path.join(IMG_DIR, nama), Buffer.from(await file.arrayBuffer()));
  return nama;
}

function ambilProduk(f) {
  return [
    f.get("nama_batik"),
    f.get("kategori"),
    f.get("jenis_motif"),
    f.get("bahan"),
    f.get("ukuran"),
    Number(f.get("harga")),
    Number(f.get("stok")),
  ];
}

export async function login(formData) {
  const rows = await query("SELECT * FROM pengguna WHERE username=? AND password=?", [
    formData.get("username"),
    formData.get("password"),
  ]);
  if (rows.length === 0) redirect("/login?error=1");
  (await cookies()).set("session", encode(rows[0].username), { httpOnly: true, sameSite: "lax", path: "/" });
  redirect("/admin");
}


export async function createProduk(formData) {
  await requireAdmin();
  const gambar = (await simpanGambar(formData.get("gambar"))) || "default.jpg";
  await query(
    "INSERT INTO produk (nama_batik, kategori, jenis_motif, bahan, ukuran, harga, stok, gambar, deskripsi) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    [...ambilProduk(formData), gambar, formData.get("deskripsi")]
  );
  redirect("/admin");
}

export async function updateProduk(formData) {
  await requireAdmin();
  const gambar = (await simpanGambar(formData.get("gambar"))) || formData.get("gambar_lama");
  await query(
    "UPDATE produk SET nama_batik=?, kategori=?, jenis_motif=?, bahan=?, ukuran=?, harga=?, stok=?, gambar=?, deskripsi=? WHERE id=?",
    [...ambilProduk(formData), gambar, formData.get("deskripsi"), Number(formData.get("id"))]
  );
  redirect("/admin");
}

export async function deleteProduk(id) {
  await requireAdmin();
  await query("DELETE FROM produk WHERE id=?", [Number(id)]);
  redirect("/admin");
}

export async function updateHero(formData) {
  await requireAdmin();
  await simpanGambar(formData.get("hero_gambar"), "hero.jpg");
  redirect("/admin");
}
