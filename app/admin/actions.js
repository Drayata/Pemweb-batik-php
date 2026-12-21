"use server";
// Pengganti proses POST di login.php, create.php, update.php, delete.php, admin_index.php.
import fs from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { query } from "../../lib/db.js";
import { encode } from "../../lib/session.js";
import { requireAdmin } from "../../lib/auth.js";
import { cekPassword, hashPassword } from "../../lib/password.js";
import { normalWa } from "../../lib/wa.js";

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
  const rows = await query("SELECT * FROM pengguna WHERE username=?", [String(formData.get("username"))]);
  const user = rows.find((r) => cekPassword(String(formData.get("password")), r.password));
  if (!user) redirect("/login?error=1");
  (await cookies()).set("session", encode(user.username), { httpOnly: true, sameSite: "lax", path: "/" });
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

export async function updateToko(formData) {
  await requireAdmin();
  const isi = (nama) => String(formData.get(nama) ?? "").trim();
  const whatsapp = normalWa(isi("whatsapp"));
  if (!whatsapp) redirect("/admin/pengaturan?status=wa");
  const instagram = isi("instagram").replace(/^@/, "");
  if (!/^[\w.]*$/.test(instagram)) redirect("/admin/pengaturan?status=ig");

  const lainnya = ["email", "alamat", "jam_buka", "pengiriman", "retur"].map((k) => [k, isi(k)]);
  await query("REPLACE INTO pengaturan (kunci, nilai) VALUES ?", [
    [["whatsapp", whatsapp], ["instagram", instagram], ...lainnya],
  ]);
  redirect("/admin/pengaturan?status=tersimpan");
}

export async function gantiPassword(formData) {
  const username = await requireAdmin();
  const baru = String(formData.get("password_baru"));
  if (baru.length < 8) redirect("/admin/pengaturan?status=pendek");
  if (baru !== formData.get("konfirmasi_password")) redirect("/admin/pengaturan?status=beda");

  const rows = await query("SELECT password FROM pengguna WHERE username=?", [username]);
  if (!rows.some((r) => cekPassword(String(formData.get("password_lama")), r.password))) {
    redirect("/admin/pengaturan?status=lama");
  }
  await query("UPDATE pengguna SET password=? WHERE username=?", [hashPassword(baru), username]);
  redirect("/admin/pengaturan?status=password");
}
