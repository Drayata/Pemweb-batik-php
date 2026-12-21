import Image from "next/image";
import { notFound } from "next/navigation";
import Menu from "../../../components/Menu.jsx";
import Footer from "../../../components/Footer.jsx";
import JsonLd from "../../../components/JsonLd.jsx";
import { ConsultButton } from "../../../components/Client.jsx";
import { AddToCartForm } from "../../../components/Keranjang.jsx";
import { query } from "../../../lib/db.js";
import { NAMA, fotoOg, fotoUrl, ringkas, rupiah, skemaJejak, skemaProduk } from "../../../lib/seo.js";
import { POTONG_PER_KG } from "../../../lib/keranjang.js";
import { bacaTarif, daftarUkuran } from "../../../lib/teks.js";
import { getToko } from "../../../lib/toko.js";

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
  const jejak = [["Beranda", "/"], ["Koleksi", "/katalog"], [data.nama_batik, `/detail/${data.id}`]];
  const tarif = bacaTarif((await getToko()).ongkir);
  const [utama, ...lainnya] = [data.foto_model, data.foto_kain, data.gambar].filter(Boolean);
  const catatan = `Produk: ${data.nama_batik}`;

  return (
    <div className="subpage-body">
      <JsonLd data={skemaProduk(data)} />
      <JsonLd data={skemaJejak(jejak)} />
      <Menu />

      <main className="page-container">
        <nav className="breadcrumb" aria-label="Jejak halaman">
          <a href="/">Beranda</a>
          <a href="/katalog">Koleksi</a>
          <span aria-current="page">{data.nama_batik}</span>
        </nav>

        <div className="detail-grid">
          <div className="detail-gallery">
            <div className="detail-image-box">
              <Image src={fotoUrl(utama)} alt={`${data.nama_batik}, motif ${data.jenis_motif}, bahan ${data.bahan}`} width={800} height={640} sizes="(max-width: 1023px) 100vw, 900px" preload />
            </div>
            {lainnya.map((foto) => (
              <Image key={foto} src={fotoUrl(foto)} alt={foto === data.foto_kain ? `Close-up kain ${data.nama_batik}` : `Motif ${data.jenis_motif} pada ${data.nama_batik}`} width={400} height={300} sizes="(max-width: 1023px) 50vw, 280px" />
            ))}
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
              {data.teknik && (
                <div className="spec-item">
                  <strong>Teknik</strong>
                  <span>Batik {data.teknik}</span>
                </div>
              )}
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

            <p className="detail-help"><a href="/panduan#ukuran" className="link-button">Lihat panduan ukuran</a></p>

            {tarif.length > 0 && (
              <details className="guide-row shipping-row">
                <summary>Estimasi ongkir mulai {rupiah(Math.min(...tarif.map((t) => t.biaya)))}</summary>
                <dl className="total-list">
                  {tarif.map((t) => (
                    <div key={t.wilayah}><dt>{t.wilayah}, {t.lama}</dt><dd>{rupiah(t.biaya)}</dd></div>
                  ))}
                </dl>
                <p>Per kilogram, kira-kira {POTONG_PER_KG} potong batik. Ongkos pastinya kami konfirmasi di chat.</p>
              </details>
            )}

            {/* Menempel di bawah layar ponsel sampai pembeli tiba di formulir. */}
            {data.stok > 0 && (
              <div className="order-bar">
                <strong>{rupiah(data.harga)}</strong>
                <a href="#pesan" className="btn-primary-sogan">Pesan Sekarang ↓</a>
              </div>
            )}

            <div id="pesan" className="checkout-card">
              <span className="eyebrow-gold">{data.stok > 0 ? "Pesan Langsung, Tanpa Daftar Akun" : "Stok Habis"}</span>
              <h2 className="section-title" style={{ fontSize: "1.65rem", marginBottom: "1rem" }}>{data.stok > 0 ? "Pesan Batik Ini" : "Tanyakan Batik Ini"}</h2>
              {data.stok > 0 ? (
                <>
                  <AddToCartForm id={data.id} harga={data.harga} stok={data.stok} ukuran={daftarUkuran(data.ukuran)} />
                  <p className="checkout-note">
                    Bayar dengan QRIS, e-wallet, atau transfer setelah stok dan ongkos kirim pasti.{" "}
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
