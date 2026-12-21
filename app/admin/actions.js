"use server";
// Pengganti proses POST di login.php, create.php, update.php, delete.php, admin_index.php.
import fs from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { query } from "../../lib/db.js";
import { encode } from "../../lib/session.js";
import { requireAdmin } from "../../lib/auth.js";
import { cekPassword, hashPassword } from "../../lib/password.js";
import { normalWa } from "../../lib/wa.js";
import { IMG_DIR } from "../../lib/foto.js";
import { DAFTAR, barisSah } from "../../lib/teks.js";

const IMG_EXT = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

// Pengganti move_uploaded_file(). Awalan acak mencegah dua foto bernama sama saling menimpa.
async function simpanGambar(file, namaTujuan) {
  if (!file || !file.size) return null;
  const nama = namaTujuan || `${randomUUID().slice(0, 8)}-${path.basename(file.name)}`;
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
    f.get("teknik"),
    f.get("terlaris") ? 1 : 0,
    f.get("deskripsi"),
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
  const model = (await simpanGambar(formData.get("foto_model"))) || "";
  const kain = (await simpanGambar(formData.get("foto_kain"))) || "";
  await query(
    "INSERT INTO produk (nama_batik, kategori, jenis_motif, bahan, ukuran, harga, stok, teknik, terlaris, deskripsi, gambar, foto_model, foto_kain) VALUES (?)",
    [[...ambilProduk(formData), gambar, model, kain]]
  );
  redirect("/admin");
}

export async function updateProduk(formData) {
  await requireAdmin();
  const gambar = (await simpanGambar(formData.get("gambar"))) || formData.get("gambar_lama");
  const model = (await simpanGambar(formData.get("foto_model"))) || formData.get("foto_model_lama");
  const kain = (await simpanGambar(formData.get("foto_kain"))) || formData.get("foto_kain_lama");
  await query(
    "UPDATE produk SET nama_batik=?, kategori=?, jenis_motif=?, bahan=?, ukuran=?, harga=?, stok=?, teknik=?, terlaris=?, deskripsi=?, gambar=?, foto_model=?, foto_kain=? WHERE id=?",
    [...ambilProduk(formData), gambar, model, kain, Number(formData.get("id"))]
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

export async function updateFotoToko(formData) {
  await requireAdmin();
  await simpanGambar(formData.get("workshop"), "workshop.jpg");
  await simpanGambar(formData.get("toko"), "toko.jpg");
  redirect("/admin/pengaturan?status=foto");
}

export async function updateToko(formData) {
  await requireAdmin();
  // Browser mengirim baris baru sebagai \r\n, yang akan melewati batas 1000 karakter di database.
  const isi = (nama) => String(formData.get(nama) ?? "").replace(/\r\n/g, "\n").trim();
  const whatsapp = normalWa(isi("whatsapp"));
  if (!whatsapp) redirect("/admin/pengaturan?status=wa");
  const instagram = isi("instagram").replace(/^@/, "");
  if (!/^[\w.]*$/.test(instagram)) redirect("/admin/pengaturan?status=ig");

  const daftar = Object.keys(DAFTAR);
  if (!daftar.every((k) => barisSah(isi(k), ...DAFTAR[k]))) redirect("/admin/pengaturan?status=daftar");

  const lainnya = [
    "email", "alamat", "jam_buka", "pengiriman", "retur",
    "cerita", "batikmark", "minimal_order", "lama_produksi", ...daftar,
  ].map((k) => [k, isi(k)]);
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
