import Menu from "../../components/Menu.jsx";
import Footer from "../../components/Footer.jsx";
import ProductCard from "../../components/ProductCard.jsx";
import { CatalogControls, ConsultButton } from "../../components/Client.jsx";
import { query } from "../../lib/db.js";
import { daftarUkuran } from "../../lib/teks.js";

export const metadata = {
  title: "Koleksi Kemeja, Blouse & Kain Batik — Pesona Batik Pekalongan",
  description: "Lihat harga dan stok kemeja batik pria, blouse wanita, dan kain batik Pekalongan. Saring menurut kategori, teknik, ukuran, dan harga, lalu pesan lewat WhatsApp.",
  alternates: { canonical: "/katalog" },
};

export default async function Katalog() {
  const produk = await query("SELECT * FROM produk ORDER BY stok > 0 DESC, id DESC");
  const ukuran = [...new Set(produk.flatMap((p) => daftarUkuran(p.ukuran)))];

  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div className="section-header">
          <div>
            <span className="eyebrow-gold">Harga &amp; Stok Tertera</span>
            <h1 className="section-title">Koleksi Batik Pekalongan</h1>
          </div>
        </div>
        <CatalogControls ukuran={ukuran} />

        <div className="product-grid">
          {produk.map((data) => <ProductCard key={data.id} data={data} />)}
        </div>

        <div id="catalogEmptyNotice" className="alert-box" role="status" style={{ display: "none", marginTop: "2rem" }}>
          Tidak ada batik yang cocok. Coba ubah saringannya, atau tanyakan stoknya kepada kami di bawah ini.
        </div>

        <section className="cta-band">
          <div>
            <h2 className="guide-title">Belum menemukan yang cocok?</h2>
            <p>Sebutkan motif, ukuran, dan anggaran Anda. Kami bantu carikan pilihannya.</p>
          </div>
          <ConsultButton className="btn-primary-sogan btn-lg">Tanya via WhatsApp →</ConsultButton>
        </section>
      </main>

      <Footer />
    </div>
  );
}
