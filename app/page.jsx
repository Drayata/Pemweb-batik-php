import Image from "next/image";
import Menu from "../components/Menu.jsx";
import Footer from "../components/Footer.jsx";
import JsonLd from "../components/JsonLd.jsx";
import { CraftButton, ConsultButton } from "../components/Client.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { query } from "../lib/db.js";
import { rupiah, skemaToko } from "../lib/seo.js";
import { getToko } from "../lib/toko.js";

export const metadata = { alternates: { canonical: "/" } };

const LANGKAH = [
  ["Pilih Batik", "Bandingkan motif, bahan, ukuran, dan harga di katalog. Stok tertera di setiap produk."],
  ["Isi Formulir", "Pilih ukuran dan jumlah, lalu tulis nama dan alamat. Total harga langsung terhitung."],
  ["Kirim ke WhatsApp", "Pesanan Anda sudah tertulis rapi di chat. Tinggal tekan kirim."],
  ["Bayar Setelah Pasti", "Kami pastikan stok dan ongkos kirim dulu. Cara pembayaran disepakati di chat."],
];

export default async function Home() {
  const toko = await getToko();
  const produk = await query("SELECT * FROM produk ORDER BY stok > 0 DESC, id DESC LIMIT 3");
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
              <a href="/katalog" className="btn-outline-hero btn-solid">Belanja Batik</a>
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
            <a href="#koleksi">Lihat Koleksi ↓</a>
            <div className="status-signature">
              <span className="status-dot"></span>
              <span>ATELIER PEKALONGAN</span>
            </div>
          </div>
        </div>
      </section>

      {/* KOLEKSI TERBARU — katalog lengkap ada di /katalog */}
      <section id="koleksi" className="catalog-section">
        <div className="section-header">
          <div>
            <span className="eyebrow-gold">Harga &amp; Stok Tertera</span>
            <h2 className="section-title">Koleksi Batik Terbaru</h2>
          </div>

          <a href="/katalog" className="action-link" style={{ padding: "0.7rem 1.2rem" }}>Lihat Semua Batik →</a>
        </div>

        <div className="product-grid">
          {produk.map((data) => <ProductCard key={data.id} data={data} />)}
        </div>
      </section>

      {/* CULTURAL HERITAGE / ABOUT US SECTION (#tentang) */}
      <section id="tentang" className="about-section">
        <div className="about-inner">
          <div className="section-header">
            <div>
              <span className="eyebrow-gold">Tentang Pesona Batik Pekalongan</span>
              <h2 className="section-title">Batik Pesisir dari Tangan Pengrajin</h2>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <CraftButton className="action-link" style={{ padding: "0.7rem 1.2rem" }}>Lihat Tahapan Membatik</CraftButton>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-story">
              <h3 className="about-subtitle">Dari Kampung Batik Kauman ke Lemari Anda</h3>
              <p>
                <strong>Pesona Batik Pekalongan (Atelier Pekalongan)</strong> menjual batik tulis dan batik cap dari Kota Pekalongan, Jawa Tengah. Kami bekerja langsung bersama pengrajin lokal yang masih memakai canting tembaga dan pewarna soga alam.
              </p>
              <p>
                Batik pesisir Pekalongan dikenal lewat warnanya yang cerah dan <em>isen-isen cecek</em> (titik malam) yang rapat. Pilih kemeja untuk kerja dan acara formal, blouse untuk sehari-hari, atau kain lembaran untuk bawahan kebaya. Batik Indonesia sendiri diakui UNESCO sebagai warisan budaya takbenda sejak 2009.
              </p>

              <div className="about-stats">
                {termurah && (
                  <div className="stat-item">
                    <span className="stat-num">{rupiah(termurah)}</span>
                    <span className="stat-label">Harga mulai, tertera di setiap produk</span>
                  </div>
                )}
                <div className="stat-item">
                  <span className="stat-num">Tulis &amp; Cap</span>
                  <span className="stat-label">Dikerjakan pengrajin lokal</span>
                </div>
                <div className="stat-item">
                  <span className="stat-num">1 Chat</span>
                  <span className="stat-label">Stok, ongkir, dan pembayaran beres di WhatsApp</span>
                </div>
              </div>

              <div className="about-workshop-box">
                <strong>Galeri &amp; Rumah Produksi</strong>
                <span>{toko.alamat} • {toko.jam_buka}</span>
              </div>
            </div>

            <div className="about-pillars">
              <div className="pillar-card">
                <h3 className="pillar-title">Motif Jlamprang: Geometris dan Tegas</h3>
                <p className="pillar-desc">Terinspirasi dari kain patola, dengan susunan bintang dan teratai yang teratur. Pas untuk Anda yang ingin tampil rapi tanpa motif bunga.</p>
              </div>
              <div className="pillar-card">
                <h3 className="pillar-title">Motif Tujuh Rupa: Cerah dan Ramai</h3>
                <p className="pillar-desc">Flora dan fauna pesisir dalam warna cerah, hasil pertemuan budaya di kota pelabuhan. Pilihan untuk busana yang ingin jadi pusat perhatian.</p>
              </div>
              <div className="pillar-card">
                <h3 className="pillar-title">Motif Buketan: Bunga yang Anggun</h3>
                <p className="pillar-desc">Namanya berasal dari kata &ldquo;bouquet&rdquo;, rangkaian bunga yang berkembang pada masa kolonial Belanda. Cocok untuk kebaya dan busana pesta.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CARA MEMESAN (#cara-pesan) */}
      <section id="cara-pesan" className="catalog-section">
        <div className="section-header">
          <div>
            <span className="eyebrow-gold">Tanpa Daftar Akun</span>
            <h2 className="section-title">Cara Memesan Batik</h2>
          </div>
          <a href="/panduan" className="action-link" style={{ padding: "0.7rem 1.2rem" }}>Baca Tanya Jawab →</a>
        </div>

        <ol className="order-steps">
          {LANGKAH.map(([judul, isi], i) => (
            <li key={judul}>
              <span className="order-num" aria-hidden="true">{i + 1}</span>
              <h3 className="pillar-title">{judul}</h3>
              <p className="pillar-desc">{isi}</p>
            </li>
          ))}
        </ol>

        <div className="cta-row">
          <a href="/katalog" className="btn-primary-sogan btn-lg">Belanja Batik →</a>
          <ConsultButton className="action-link btn-lg">Tanya via WhatsApp</ConsultButton>
        </div>
      </section>
      </main>

      <Footer />
    </>
  );
}
