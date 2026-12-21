import Menu from "../../../components/Menu.jsx";
import Footer from "../../../components/Footer.jsx";
import { requireAdmin } from "../../../lib/auth.js";
import { getToko } from "../../../lib/toko.js";
import { formatWa } from "../../../lib/wa.js";
import { ListTextarea } from "../../../components/Client.jsx";
import { gantiPassword, updateFotoToko, updateToko } from "../actions.js";

export const metadata = { title: "Pengaturan Toko — Pesona Batik Pekalongan" };

const SUKSES = {
  tersimpan: "Pengaturan toko tersimpan dan sudah tampil di situs.",
  password: "Password berhasil diganti.",
  foto: "Foto toko tersimpan dan sudah tampil di situs.",
};
const GAGAL = {
  wa: "Nomor WhatsApp tidak valid. Gunakan nomor Indonesia, contoh 0812-3456-7890.",
  ig: "Isi Instagram dengan nama akun saja, bukan tautan.",
  daftar: "Ada daftar yang formatnya belum sesuai. Tulis satu entri per baris dan pisahkan kolom dengan tanda |.",
  pendek: "Password baru minimal 8 karakter.",
  beda: "Konfirmasi password tidak sama dengan password baru.",
  lama: "Password lama salah.",
};

export default async function Pengaturan({ searchParams }) {
  await requireAdmin();
  const toko = await getToko();
  const { status } = await searchParams;

  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div className="crud-card">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <div>
              <span className="eyebrow-gold">Informasi Usaha</span>
              <h1 className="section-title" style={{ fontSize: "2.2rem" }}>Pengaturan Toko</h1>
            </div>
            <a href="/admin" className="action-link">← Kembali ke Dashboard</a>
          </div>

          {SUKSES[status] && <div className="alert-box alert-success" role="status">{SUKSES[status]}</div>}
          {GAGAL[status] && <div className="alert-box" role="alert">{GAGAL[status]}</div>}

          <form action={updateToko}>
            <div className="form-group">
              <label htmlFor="whatsapp">Nomor WhatsApp Pesanan</label>
              <input type="tel" id="whatsapp" name="whatsapp" className="form-control" defaultValue={formatWa(toko.whatsapp)} required />
            </div>
            <div className="form-group">
              <label htmlFor="toko_alamat">Alamat Galeri</label>
              <textarea id="toko_alamat" name="alamat" className="form-control" rows={2} maxLength={1000} defaultValue={toko.alamat} required></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="jam_buka">Jam Buka</label>
              <input type="text" id="jam_buka" name="jam_buka" className="form-control" maxLength={200} defaultValue={toko.jam_buka} required />
            </div>

            <p className="pillar-desc" style={{ margin: "1.75rem 0 1rem" }}>
              Kolom berikut opsional. Jika dikosongkan, bagiannya tidak tampil di situs.
            </p>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" className="form-control" maxLength={200} defaultValue={toko.email} />
            </div>
            <div className="form-group">
              <label htmlFor="instagram">Nama Akun Instagram</label>
              <input type="text" id="instagram" name="instagram" className="form-control" maxLength={50} defaultValue={toko.instagram} />
            </div>
            <div className="form-group">
              <label htmlFor="pengiriman">Informasi Pengiriman</label>
              <textarea id="pengiriman" name="pengiriman" className="form-control" rows={3} maxLength={1000} placeholder="Kurir yang dipakai, lama proses, dan jangkauan kirim" defaultValue={toko.pengiriman}></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="retur">Kebijakan Tukar &amp; Retur</label>
              <textarea id="retur" name="retur" className="form-control" rows={3} maxLength={1000} placeholder="Batas waktu dan syarat penukaran barang" defaultValue={toko.retur}></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="cerita">Cerita Pemilik</label>
              <textarea id="cerita" name="cerita" className="form-control" rows={5} maxLength={1000} placeholder="Siapa Anda, kapan usaha dimulai, dan mengapa memilih batik" defaultValue={toko.cerita}></textarea>
            </div>
            <div className="form-group">
              <label htmlFor="batikmark">Nomor Batikmark</label>
              <input type="text" id="batikmark" name="batikmark" className="form-control" maxLength={100} defaultValue={toko.batikmark} />
            </div>
            <div className="form-group">
              <label htmlFor="minimal_order">Minimal Order Seragam &amp; Grosir</label>
              <input type="text" id="minimal_order" name="minimal_order" className="form-control" maxLength={200} defaultValue={toko.minimal_order} />
            </div>
            <div className="form-group">
              <label htmlFor="lama_produksi">Lama Produksi Seragam &amp; Grosir</label>
              <input type="text" id="lama_produksi" name="lama_produksi" className="form-control" maxLength={200} defaultValue={toko.lama_produksi} />
            </div>

            <p className="pillar-desc" style={{ margin: "1.75rem 0 1rem" }}>
              Untuk daftar di bawah ini, tulis satu entri per baris dan pisahkan kolomnya dengan tanda |.
            </p>
            <ListTextarea nama="ongkir" label="Estimasi Ongkir per Kg" format="Wilayah | biaya | lama kirim" defaultValue={toko.ongkir} />
            <ListTextarea nama="panduan_ukuran" label="Panduan Ukuran" format="Model | ukuran | lingkar dada cm | panjang cm" defaultValue={toko.panduan_ukuran} />
            <ListTextarea nama="testimoni" label="Testimoni Pelanggan" format="Nama | kota | isi testimoni" defaultValue={toko.testimoni} />
            <ListTextarea nama="klien" label="Klien Seragam &amp; Grosir" format="Nama klien" defaultValue={toko.klien} />

            <button type="submit" className="btn-primary-sogan" style={{ width: "100%", padding: "0.95rem" }}>Simpan Pengaturan</button>
          </form>
        </div>

        <div className="crud-card">
          <h2 className="guide-title">Foto Toko</h2>
          <form action={updateFotoToko}>
            <div className="form-group">
              <label htmlFor="workshop">Foto Workshop, untuk Halaman Tentang Kami</label>
              <input type="file" id="workshop" name="workshop" className="form-control" accept="image/*" />
            </div>
            <div className="form-group">
              <label htmlFor="toko">Foto Toko, untuk Halaman Kontak</label>
              <input type="file" id="toko" name="toko" className="form-control" accept="image/*" />
            </div>
            <button type="submit" className="btn-primary-sogan" style={{ width: "100%", padding: "0.95rem" }}>Simpan Foto</button>
          </form>
        </div>

        <div className="crud-card">
          <h2 className="guide-title">Ganti Password</h2>
          <form action={gantiPassword}>
            <div className="form-group">
              <label htmlFor="password_lama">Password Lama</label>
              <input type="password" id="password_lama" name="password_lama" className="form-control" autoComplete="current-password" required />
            </div>
            <div className="form-group">
              <label htmlFor="password_baru">Password Baru (Minimal 8 Karakter)</label>
              <input type="password" id="password_baru" name="password_baru" className="form-control" autoComplete="new-password" minLength={8} required />
            </div>
            <div className="form-group">
              <label htmlFor="konfirmasi_password">Ulangi Password Baru</label>
              <input type="password" id="konfirmasi_password" name="konfirmasi_password" className="form-control" autoComplete="new-password" minLength={8} required />
            </div>
            <button type="submit" className="btn-primary-sogan" style={{ width: "100%", padding: "0.95rem" }}>Ganti Password</button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
