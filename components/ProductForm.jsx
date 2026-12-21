import Menu from "./Menu.jsx";
import Footer from "./Footer.jsx";
import { TEKNIK } from "../lib/teks.js";

const KATEGORI = ["Kemeja Pria", "Blouse Wanita", "Kain Batik", "Sarimbit"];
const grid2 = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" };

// Form bersama untuk create.php & update.php. data kosong = mode tambah.
export default function ProductForm({ action, data, eyebrow, judul, tombol }) {
  const edit = Boolean(data);
  data = data || {};
  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div className="crud-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <div>
              <span className="eyebrow-gold">{eyebrow}</span>
              <h1 className="section-title" style={{ fontSize: "2.2rem" }}>{judul}</h1>
            </div>
            <a href="/admin" className="action-link">← Kembali ke Dashboard</a>
          </div>

          <form action={action}>
            {edit && (
              <>
                <input type="hidden" name="id" defaultValue={data.id} />
                <input type="hidden" name="gambar_lama" defaultValue={data.gambar} />
                <input type="hidden" name="foto_model_lama" defaultValue={data.foto_model} />
                <input type="hidden" name="foto_kain_lama" defaultValue={data.foto_kain} />
              </>
            )}

            <div className="form-group">
              <label htmlFor="nama_batik">Nama Batik</label>
              <input type="text" id="nama_batik" name="nama_batik" className="form-control" placeholder={edit ? undefined : "Contoh: Kemeja Batik Tulis Jlamprang Eksklusif"} defaultValue={data.nama_batik} required />
            </div>

            <div style={grid2}>
              <div className="form-group">
                <label htmlFor="kategori">Kategori</label>
                <select id="kategori" name="kategori" className="form-control" defaultValue={data.kategori} required>
                  {KATEGORI.map((k) => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="jenis_motif">Jenis Motif</label>
                <input type="text" id="jenis_motif" name="jenis_motif" className="form-control" placeholder={edit ? undefined : "Contoh: Jlamprang / Tujuh Rupa / Buketan"} defaultValue={data.jenis_motif} required />
              </div>
            </div>

            <div style={grid2}>
              <div className="form-group">
                <label htmlFor="bahan">Bahan Kain</label>
                <input type="text" id="bahan" name="bahan" className="form-control" placeholder={edit ? undefined : "Contoh: Katun Primisima / Mori Sutra"} defaultValue={data.bahan} required />
              </div>

              <div className="form-group">
                <label htmlFor="ukuran">Ukuran Tersedia</label>
                <input type="text" id="ukuran" name="ukuran" className="form-control" placeholder={edit ? undefined : "Contoh: M, L, XL atau 200x115 cm"} defaultValue={data.ukuran} required />
              </div>
            </div>

            <div style={grid2}>
              <div className="form-group">
                <label htmlFor="harga">Harga (Rp)</label>
                <input type="number" id="harga" name="harga" className="form-control" placeholder={edit ? undefined : "Contoh: 275000"} defaultValue={data.harga} required />
              </div>

              <div className="form-group">
                <label htmlFor="stok">Stok (pcs)</label>
                <input type="number" id="stok" name="stok" className="form-control" placeholder={edit ? undefined : "Contoh: 10"} defaultValue={data.stok} required />
              </div>
            </div>

            <div style={{ ...grid2, alignItems: "center" }}>
              <div className="form-group">
                <label htmlFor="teknik">Teknik Batik</label>
                <select id="teknik" name="teknik" className="form-control" defaultValue={data.teknik || ""} required>
                  <option value="" disabled>Pilih teknik</option>
                  {TEKNIK.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>

              <label className="check-row">
                <input type="checkbox" name="terlaris" defaultChecked={Boolean(data.terlaris)} />
                Tampilkan di Produk Terlaris
              </label>
            </div>

            <div className="form-group">
              <label htmlFor="gambar">
                {edit ? `Ganti Foto Produk ( Saat ini: ${data.gambar} )` : "Foto Produk Batik (Kosongkan untuk default.jpg)"}
              </label>
              <input type="file" id="gambar" name="gambar" className="form-control" accept="image/*" />
            </div>

            <div style={grid2}>
              <div className="form-group">
                <label htmlFor="foto_model">Foto Dipakai Model (Opsional)</label>
                <input type="file" id="foto_model" name="foto_model" className="form-control" accept="image/*" />
              </div>

              <div className="form-group">
                <label htmlFor="foto_kain">Foto Close-up Kain (Opsional)</label>
                <input type="file" id="foto_kain" name="foto_kain" className="form-control" accept="image/*" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="deskripsi">Deskripsi Lengkap</label>
              <textarea id="deskripsi" name="deskripsi" className="form-control" rows={4} placeholder={edit ? undefined : "Tuliskan filosofi motif, karakteristik bahan, dan petunjuk perawatan..."} defaultValue={data.deskripsi} required></textarea>
            </div>

            <button type="submit" className="btn-primary-sogan" style={{ width: "100%", padding: "0.95rem" }}>
              {tombol}
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
