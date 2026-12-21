import fs from "node:fs";
import Menu from "../../components/Menu.jsx";
import Footer from "../../components/Footer.jsx";
import { DeleteButton } from "../../components/Client.jsx";
import { requireAdmin } from "../../lib/auth.js";
import { query } from "../../lib/db.js";
import { deleteProduk, updateHero } from "./actions.js";

export const metadata = { title: "Dashboard Admin — Pesona Batik Pekalongan" };

const STOK_MENIPIS = 5;

export default async function AdminIndex() {
  const username = await requireAdmin();
  const produk = await query("SELECT * FROM produk ORDER BY id DESC");
  const menipis = produk.filter((p) => p.stok <= STOK_MENIPIS).sort((a, b) => a.stok - b.stok);
  const totalStok = produk.reduce((n, p) => n + p.stok, 0);
  const nilaiStok = produk.reduce((n, p) => n + p.stok * p.harga, 0);
  const heroVer = fs.existsSync("assets/img/hero.jpg") ? fs.statSync("assets/img/hero.jpg").mtimeMs : 1;

  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div className="admin-toolbar">
          <div>
            <span className="eyebrow-gold">Manajemen Katalog Produk</span>
            <h1 className="section-title" style={{ fontSize: "2.2rem" }}>Halo, {username}</h1>
          </div>
          <div className="admin-actions">
            <a href="/admin/create" className="btn-primary-sogan">+ Tambah Baju Batik</a>
            <a href="/admin/pengaturan" className="action-link" style={{ padding: "0.7rem 1.1rem" }}>Pengaturan Toko</a>
            <a href="/katalog" className="action-link" style={{ padding: "0.7rem 1.1rem" }}>Lihat Katalog Publik</a>
            <a href="/logout" className="action-link delete" style={{ padding: "0.7rem 1.1rem" }}>Logout</a>
          </div>
        </div>

        {/* Ringkasan Stok */}
        <section aria-label="Ringkasan stok" style={{ marginBottom: "1.75rem" }}>
          <div className="about-stats" style={{ margin: 0 }}>
            <div>
              <span className="stat-num">{produk.length}</span>
              <span className="stat-label">Produk di katalog</span>
            </div>
            <div>
              <span className="stat-num">{totalStok.toLocaleString("id-ID")} pcs</span>
              <span className="stat-label">Total stok</span>
            </div>
            <div>
              <span className="stat-num">Rp {nilaiStok.toLocaleString("id-ID")}</span>
              <span className="stat-label">Nilai stok (harga jual)</span>
            </div>
          </div>
          {menipis.length > 0 && (
            <div className="about-workshop-box">
              <strong>Perlu Restok ({STOK_MENIPIS} pcs atau kurang)</strong>
              <ul className="restock-list">
                {menipis.map((p) => (
                  <li key={p.id}>
                    <a href={`/admin/update/${p.id}`}>{p.nama_batik}</a>: {p.stok > 0 ? `sisa ${p.stok} pcs` : "habis"}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Pengaturan Gambar Hero Section */}
        <div className="admin-toolbar" style={{ marginBottom: "1.75rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
            <img
              src={`/assets/img/hero.jpg?v=${heroVer}`}
              width="120"
              height="72"
              alt="Preview Hero"
              style={{ objectFit: "cover", border: "1px solid rgba(74, 44, 17, 0.25)" }}
            />
            <div>
              <span className="eyebrow-gold">Tampilan Utama (Hero Banner)</span>
              <strong style={{ display: "block", fontFamily: "var(--font-serif)", fontSize: "1.4rem" }}>Gambar Background Hero Section</strong>
              <span style={{ fontSize: "0.8rem", color: "rgba(38, 33, 29, 0.72)" }}>
                Unggah foto baru untuk mengganti background utama halaman depan (`assets/img/hero.jpg`).
              </span>
            </div>
          </div>

          <form action={updateHero} style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <input type="file" name="hero_gambar" className="form-control" accept="image/*" style={{ width: "auto", maxWidth: "260px" }} required />
            <button type="submit" className="btn-primary-sogan">Ganti Gambar Hero</button>
          </form>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Gambar</th>
                <th>Nama Batik</th>
                <th>Kategori</th>
                <th>Motif</th>
                <th>Bahan</th>
                <th>Ukuran</th>
                <th>Harga</th>
                <th>Stok</th>
                <th>Deskripsi</th>
                <th>Operasi</th>
              </tr>
            </thead>
            <tbody>
              {produk.map((data, i) => (
                <tr key={data.id}>
                  <td>{i + 1}</td>
                  <td>
                    <img src={`/assets/img/${encodeURIComponent(data.gambar || "default.jpg")}`} width="60" alt={data.nama_batik} />
                  </td>
                  <td><strong>{data.nama_batik}</strong></td>
                  <td>{data.kategori}</td>
                  <td>{data.jenis_motif}</td>
                  <td>{data.bahan}</td>
                  <td>{data.ukuran}</td>
                  <td>Rp {data.harga.toLocaleString("id-ID")}</td>
                  <td>{data.stok} pcs</td>
                  <td style={{ maxWidth: "240px" }}>{data.deskripsi}</td>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <a href={`/admin/update/${data.id}`} className="action-link">Edit</a>{" "}
                    <DeleteButton action={deleteProduk.bind(null, data.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Footer />
    </div>
  );
}
