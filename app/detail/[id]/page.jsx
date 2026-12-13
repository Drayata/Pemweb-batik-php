import { redirect } from "next/navigation";
import Menu from "../../../components/Menu.jsx";
import Footer from "../../../components/Footer.jsx";
import { CheckoutForm } from "../../../components/Client.jsx";
import { query } from "../../../lib/db.js";

async function ambil(params) {
  const [data] = await query("SELECT * FROM produk WHERE id=?", [Number((await params).id)]);
  return data;
}

export async function generateMetadata({ params }) {
  const data = await ambil(params);
  return { title: `${data ? data.nama_batik : "Produk"} — Pesona Batik Pekalongan` };
}

export default async function Detail({ params }) {
  const data = await ambil(params);
  if (!data) redirect("/");

  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div style={{ marginBottom: "1.5rem" }}>
          <a href="/#katalog" className="action-link">← Kembali ke Katalog Batik</a>
        </div>

        <div className="detail-grid">
          <div className="detail-image-box">
            <img src={`/assets/img/${encodeURIComponent(data.gambar || "default.jpg")}`} alt={data.nama_batik} />
          </div>

          <div>
            <span className="eyebrow-gold">{data.kategori} • Motif {data.jenis_motif}</span>
            <h1 className="section-title" style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{data.nama_batik}</h1>
            <p className="product-price" style={{ fontSize: "1.65rem", marginBottom: "1rem" }}>
              Rp {data.harga.toLocaleString("id-ID")}
            </p>

            <p style={{ fontSize: "0.95rem", color: "rgba(38, 33, 29, 0.85)" }}>{data.deskripsi}</p>

            <div className="spec-list">
              <div className="spec-item">
                <strong>Jenis Motif</strong>
                <span>{data.jenis_motif}</span>
              </div>
              <div className="spec-item">
                <strong>Bahan Kain</strong>
                <span>{data.bahan}</span>
              </div>
              <div className="spec-item">
                <strong>Ukuran Tersedia</strong>
                <span>{data.ukuran}</span>
              </div>
              <div className="spec-item">
                <strong>Ketersediaan Stok</strong>
                <span>{data.stok} pcs</span>
              </div>
            </div>

            {/* Direct WhatsApp Checkout Form (PRD.md Section 4.2) */}
            <div className="checkout-card">
              <span className="eyebrow-gold">Pemesanan Langsung (Direct Checkout)</span>
              <h2 className="section-title" style={{ fontSize: "1.65rem", marginBottom: "1rem" }}>Form Pemesanan via WhatsApp</h2>
              <CheckoutForm data={data} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
