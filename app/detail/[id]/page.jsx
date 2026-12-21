import Image from "next/image";
import { notFound } from "next/navigation";
import Menu from "../../../components/Menu.jsx";
import Footer from "../../../components/Footer.jsx";
import JsonLd from "../../../components/JsonLd.jsx";
import { CheckoutForm, ConsultButton } from "../../../components/Client.jsx";
import { query } from "../../../lib/db.js";
import { NAMA, fotoOg, fotoUrl, ringkas, rupiah, skemaJejak, skemaProduk } from "../../../lib/seo.js";

async function ambil(params) {
  const [data] = await query("SELECT * FROM produk WHERE id=?", [Number((await params).id) || 0]);
  return data;
}

export async function generateMetadata({ params }) {
  const data = await ambil(params);
  if (!data) return { title: "Produk Tidak Ditemukan — Pesona Batik Pekalongan" };
  const url = `/detail/${data.id}`;
  return {
    title: `${data.nama_batik} — ${NAMA}`,
    description: ringkas(`${rupiah(data.harga)}, ${data.bahan}, ukuran ${data.ukuran}. ${data.deskripsi}`),
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "id_ID", siteName: NAMA, url, images: [{ url: fotoOg(data.gambar), alt: data.nama_batik }] },
  };
}

export default async function Detail({ params }) {
  const data = await ambil(params);
  if (!data) notFound();
  const jejak = [["Beranda", "/"], ["Katalog", "/katalog"], [data.nama_batik, `/detail/${data.id}`]];
  const catatan = `Produk: ${data.nama_batik}`;

  return (
    <div className="subpage-body">
      <JsonLd data={skemaProduk(data)} />
      <JsonLd data={skemaJejak(jejak)} />
      <Menu />

      <main className="page-container">
        <nav className="breadcrumb" aria-label="Jejak halaman">
          <a href="/">Beranda</a>
          <a href="/katalog">Katalog</a>
          <span aria-current="page">{data.nama_batik}</span>
        </nav>

        <div className="detail-grid">
          <div className="detail-image-box">
            <Image src={fotoUrl(data.gambar)} alt={`${data.nama_batik}, motif ${data.jenis_motif}, bahan ${data.bahan}`} width={800} height={640} sizes="(max-width: 1023px) 100vw, 560px" preload />
          </div>

          <div>
            <span className="eyebrow-gold">{data.kategori} • Motif {data.jenis_motif}</span>
            <h1 className="section-title" style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{data.nama_batik}</h1>
            <p className="product-price" style={{ fontSize: "1.65rem", marginBottom: "1rem" }}>
              {rupiah(data.harga)}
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
                <span>{data.stok > 0 ? `${data.stok} pcs, siap dipesan` : "Habis"}</span>
              </div>
            </div>

            {/* Menempel di bawah layar ponsel sampai pembeli tiba di formulir. */}
            {data.stok > 0 && (
              <div className="order-bar">
                <strong>{rupiah(data.harga)}</strong>
                <a href="#pesan" className="btn-primary-sogan">Pesan Sekarang ↓</a>
              </div>
            )}

            {/* Direct WhatsApp Checkout Form (PRD.md Section 4.2) */}
            <div id="pesan" className="checkout-card">
              <span className="eyebrow-gold">{data.stok > 0 ? "Pesan Langsung, Tanpa Daftar Akun" : "Stok Habis"}</span>
              <h2 className="section-title" style={{ fontSize: "1.65rem", marginBottom: "1rem" }}>{data.stok > 0 ? "Pesan Batik Ini" : "Tanyakan Batik Ini"}</h2>
              {data.stok > 0 ? (
                <>
                  <CheckoutForm data={data} />
                  <p className="checkout-note">
                    Belum bayar apa pun di tahap ini. Kami pastikan stok dan ongkos kirim dulu di chat.{" "}
                    <ConsultButton motif={data.jenis_motif} catatan={catatan} className="link-button">Masih ragu? Tanya dulu</ConsultButton>
                  </p>
                </>
              ) : (
                <>
                  <p style={{ marginBottom: "1rem" }}>Batik ini sedang habis. Tanyakan kapan tersedia lagi, atau minta pilihan dengan motif serupa.</p>
                  <ConsultButton motif={data.jenis_motif} catatan={catatan} className="btn-primary-sogan btn-lg">Tanya via WhatsApp →</ConsultButton>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
