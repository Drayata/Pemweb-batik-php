import Menu from "../../components/Menu.jsx";
import Footer from "../../components/Footer.jsx";
import ProductCard from "../../components/ProductCard.jsx";
import { CatalogControls, ConsultButton } from "../../components/Client.jsx";
import { query } from "../../lib/db.js";

export const metadata = {
  title: "Katalog Kemeja, Blouse & Kain Batik — Pesona Batik Pekalongan",
  description: "Lihat harga dan stok kemeja batik pria, blouse wanita, dan kain batik Pekalongan. Cari menurut motif atau kategori, lalu pesan lewat WhatsApp.",
  alternates: { canonical: "/katalog" },
};

export default async function Katalog() {
  const produk = await query("SELECT * FROM produk ORDER BY stok > 0 DESC, id DESC");

  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div className="section-header">
          <div>
            <span className="eyebrow-gold">Harga &amp; Stok Tertera</span>
            <h1 className="section-title">Katalog Batik Pekalongan</h1>
          </div>
          <CatalogControls />
        </div>

        <div className="product-grid">
          {produk.map((data) => <ProductCard key={data.id} data={data} />)}
        </div>

        <div id="catalogEmptyNotice" className="alert-box" role="status" style={{ display: "none", marginTop: "2rem" }}>
          Tidak ada batik yang cocok. Coba kata lain, atau tanyakan stoknya kepada kami di bawah ini.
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
