import Image from "next/image";
import Menu from "../components/Menu.jsx";
import Footer from "../components/Footer.jsx";
import JsonLd from "../components/JsonLd.jsx";
import { CraftButton, ConsultButton } from "../components/Client.jsx";
import ProductCard from "../components/ProductCard.jsx";
import OrderSteps from "../components/OrderSteps.jsx";
import { query } from "../lib/db.js";
import { rupiah, skemaToko } from "../lib/seo.js";
import { baris } from "../lib/teks.js";
import { getToko } from "../lib/toko.js";

export const metadata = { alternates: { canonical: "/" } };

const KEUNGGULAN = [
  ["Harga dan Stok Terbuka", "Setiap batik mencantumkan harga dan jumlah stoknya. Anda tidak perlu bertanya dulu untuk tahu."],
  ["Teknik Disebut Jelas", "Tulis, cap, atau kombinasi tertera di setiap produk, jadi Anda tahu apa yang dibayar."],
  ["Pesan Tanpa Daftar Akun", "Isi nama dan alamat sekali, lalu pesanan terkirim lewat WhatsApp."],
  ["Bayar Setelah Pasti", "Kami pastikan stok dan ongkos kirim dulu. Setelah itu baru Anda membayar."],
];

export default async function Home() {
  const toko = await getToko();
  const testimoni = baris(toko.testimoni);
  const terlaris = await query("SELECT * FROM produk WHERE terlaris = 1 ORDER BY stok > 0 DESC, id DESC LIMIT 3");
  const produk = terlaris.length ? terlaris : await query("SELECT * FROM produk ORDER BY stok > 0 DESC, id DESC LIMIT 3");
  const [{ termurah }] = await query("SELECT MIN(harga) AS termurah FROM produk WHERE stok > 0");

  return (
    <>
      <JsonLd data={skemaToko(toko)} />
      <main>
      {/* FULL-BLEED 100VH IMAGE-ORIENTED HERO VIEWPORT */}
      <section className="hero-studio">
        {/* Full-Bleed Hero Image Layer */}
        <div className="hero-bg-media">
          <Image src="/assets/img/hero.jpg" alt="Kain batik Pekalongan motif merak dan bunga pada gawangan kayu, di samping canting dan malam" className="hero-bg-image" fill sizes="max(100vw, 178vh)" preload fetchPriority="high" />
        </div>

        {/* Cinematic Chiaroscuro Vignette Layer */}
        <div className="studio-backdrop"></div>

        {/* Dappled Studio Window & Foliage Lighting Shadow */}
        <svg className="shadow-dappled" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <filter id="dappled-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="38" />
            </filter>
          </defs>
          <g filter="url(#dappled-blur)" fill="#191512" fillOpacity="0.09">
            <polygon points="0,0 520,0 180,900 0,900" />
            <ellipse cx="1180" cy="180" rx="260" ry="120" transform="rotate(-18 1180 180)" />
            <ellipse cx="1260" cy="340" rx="220" ry="95" transform="rotate(-24 1260 340)" />
            <ellipse cx="1090" cy="490" rx="190" ry="80" transform="rotate(-15 1090 490)" />
          </g>
        </svg>

        <div className="studio-floor"></div>

        {/* Top Navigation Component */}
        <Menu />

        {/* Main Content Perimeter Canvas */}
        <div className="hero-perimeter">
          {/* Top-Left Quadrant */}
          <div className="hero-top-left">
            <span className="hero-eyebrow">Kemeja, Blouse &amp; Kain Batik</span>
            <h1 className="hero-headline">
              <span>Batik Pekalongan</span>{" "}
              <span>tulis dan cap asli</span>
            </h1>

            <div className="dual-cta-group">
              <a href="/katalog" className="btn-outline-hero btn-solid">Lihat Koleksi</a>
              {/* Pelengkap visual dari tautan di sebelahnya, jadi dilewati keyboard dan pembaca layar. */}
              <a href="/katalog" className="btn-circle-hero btn-solid" aria-hidden="true" tabIndex={-1}>
                <span className="arrow-shift">→</span>
              </a>
            </div>
            <p className="hero-price-note">
              {termurah && <>Mulai <strong>{rupiah(termurah)}</strong>. </>}Pesan tanpa daftar akun.
            </p>
          </div>

          {/* Bottom Perimeter Row: Editorial Description & Floating Craft Card */}
          <div className="hero-bottom-row">
            <p className="hero-editorial-copy">
              Dikerjakan bersama pengrajin lokal Pekalongan. Cek harga, bahan, dan stoknya di sini, lalu pesan langsung lewat WhatsApp.
            </p>

            <CraftButton className="craft-media-card">
              <div className="craft-thumb">
                <svg viewBox="0 0 64 48" xmlns="http://www.w3.org/2000/svg">
                  <rect width="64" height="48" fill="#382518" />
                  <circle cx="32" cy="24" r="16" stroke="#D9A86C" strokeWidth="1.2" fill="none" />
                  <circle cx="32" cy="24" r="8" stroke="#F6F2EC" strokeWidth="1" fill="none" />
                  <circle cx="32" cy="24" r="2.5" fill="#D9A86C" />
                </svg>
              </div>
              <div className="craft-meta">
                <span className="craft-title">Lihat Tahapan Membatik</span>
                <span className="craft-sub">Canting &amp; Pewarna Alam</span>
              </div>
            </CraftButton>
          </div>
        </div>

        {/* Bottom Hairline Footer Bar inside Hero */}
        <div className="hero-hairline-footer">
          <div className="hero-footer-inner">
            <a href="#koleksi">Gulir untuk Menjelajahi ↓</a>
            <div className="status-signature">
              <span className="status-dot"></span>
              <span>ATELIER PEKALONGAN</span>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUK TERLARIS — ditandai pemilik di /admin. Belum ada yang ditandai: tampilkan yang terbaru. */}
      <section id="koleksi" className="catalog-section">
        <div className="section-header">
          <div>
            <span className="eyebrow-gold">Harga &amp; Stok Tertera</span>
            <h2 className="section-title">{terlaris.length ? "Produk Terlaris" : "Koleksi Batik Terbaru"}</h2>
          </div>

          <a href="/katalog" className="action-link" style={{ padding: "0.7rem 1.2rem" }}>Lihat Semua Batik →</a>
        </div>

        <div className="product-grid">
          {produk.map((data) => <ProductCard key={data.id} data={data} />)}
        </div>
      </section>

      {/* KEUNGGULAN (#tentang) — cerita lengkap ada di /tentang */}
      <section id="tentang" className="about-section">
        <div className="about-inner">
          <div className="section-header">
            <div>
              <span className="eyebrow-gold">Mengapa Belanja di Sini</span>
              <h2 className="section-title">Batik Pekalongan Tanpa Tebak-tebakan</h2>
            </div>
            <a href="/tentang" className="action-link" style={{ padding: "0.7rem 1.2rem" }}>Kenali Kami →</a>
          </div>

          <div className="pillar-grid">
            {KEUNGGULAN.map(([judul, isi]) => (
              <div key={judul} className="pillar-card">
                <h3 className="pillar-title">{judul}</h3>
                <p className="pillar-desc">{isi}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONI — tampil setelah pemilik mengisinya di /admin/pengaturan */}
      {testimoni.length > 0 && (
        <section id="testimoni" className="catalog-section">
          <div className="section-header">
            <div>
              <span className="eyebrow-gold">Kata Pelanggan</span>
              <h2 className="section-title">Pengalaman Mereka yang Sudah Memesan</h2>
            </div>
          </div>
          <div className="quote-grid">
            {testimoni.map(([nama, kota, isi]) => (
              <figure key={nama + isi}>
                <blockquote>{isi}</blockquote>
                <figcaption><strong>{nama}</strong>, {kota}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* CARA MEMESAN (#cara-pesan) */}
      <section id="cara-pesan" className="catalog-section">
        <div className="section-header">
          <div>
            <span className="eyebrow-gold">Tanpa Daftar Akun</span>
            <h2 className="section-title">Cara Memesan Batik</h2>
          </div>
          <a href="/panduan" className="action-link" style={{ padding: "0.7rem 1.2rem" }}>Baca Panduan &amp; FAQ →</a>
        </div>

        <OrderSteps />

        <div className="cta-row">
          <a href="/katalog" className="btn-primary-sogan btn-lg">Lihat Koleksi →</a>
          <ConsultButton className="action-link btn-lg">Tanya via WhatsApp</ConsultButton>
        </div>
      </section>
      </main>

      <Footer />
    </>
  );
}
