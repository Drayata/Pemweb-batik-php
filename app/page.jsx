import fs from "node:fs";
import Menu from "../components/Menu.jsx";
import Footer from "../components/Footer.jsx";
import { CraftButton, ConsultButton, CatalogControls } from "../components/Client.jsx";
import { query } from "../lib/db.js";

export default async function Home() {
  const produk = await query("SELECT * FROM produk ORDER BY id DESC");
  const heroVer = fs.existsSync("assets/img/hero.jpg") ? fs.statSync("assets/img/hero.jpg").mtimeMs : 1;

  return (
    <>
      {/* FULL-BLEED 100VH IMAGE-ORIENTED HERO VIEWPORT */}
      <section className="hero-studio">
        {/* Full-Bleed Hero Image Layer */}
        <div className="hero-bg-media">
          <img src={`/assets/img/hero.jpg?v=${heroVer}`} alt="Koleksi Utama Pesona Batik Pekalongan" className="hero-bg-image" />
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
            <span className="hero-eyebrow">PESONA BATIK PEKALONGAN • EST. PEKALONGAN</span>
            <h1 className="hero-headline">
              <span>Karya Autentik</span>
              <span>Khas Pekalongan</span>
            </h1>

            <div className="dual-cta-group">
              <a href="#katalog" className="btn-outline-hero">JELAJAHI KOLEKSI</a>
              <a href="#katalog" className="btn-circle-hero" aria-label="Jelajahi Koleksi">
                <span className="arrow-shift">↓</span>
              </a>
            </div>
          </div>

          {/* Bottom Perimeter Row: Editorial Description & Floating Craft Card */}
          <div className="hero-bottom-row">
            <p className="hero-editorial-copy">
              Batik tulis Pekalongan dirancang untuk Anda yang menghargai ketelitian tangan pengrajin dan keindahan motif pesisir dalam setiap momen istimewa.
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
                <span className="craft-title">TAHAPAN MEMBATIK</span>
                <span className="craft-sub">Canting &amp; Pewarna Alam</span>
              </div>
            </CraftButton>
          </div>
        </div>

        {/* Bottom Hairline Footer Bar inside Hero */}
        <div className="hero-hairline-footer">
          <div className="hero-footer-inner">
            <a href="#katalog">Explore  ↓</a>
            <div className="status-signature">
              <span className="status-dot"></span>
              <span>ATELIER PEKALONGAN</span>
            </div>
          </div>
        </div>
      </section>

      {/* CURATED COLLECTION CATALOG SECTION */}
      <section id="katalog" className="catalog-section">
        <div className="section-header">
          <div>
            <span className="eyebrow-gold">Katalog Resmi Pesona Batik Pekalongan</span>
            <h2 className="section-title">Koleksi Warisan Pesisir</h2>
          </div>

          {/* Client-Side Search & Category Filter */}
          <CatalogControls />
        </div>

        <div className="product-grid" id="productGrid">
          {produk.map((data) => (
            <article
              key={data.id}
              className="product-card"
              data-nama={data.nama_batik}
              data-motif={data.jenis_motif}
              data-kategori={data.kategori}
            >
              <div className="product-img-wrap">
                <span className="badge-kategori">{data.kategori}</span>
                <img src={`/assets/img/${encodeURIComponent(data.gambar || "default.jpg")}`} alt={data.nama_batik} />
              </div>

              <div className="product-body">
                <span className="product-motif">Motif {data.jenis_motif}</span>
                <h3 className="product-title">{data.nama_batik}</h3>
                <p className="product-meta">
                  Bahan: <strong>{data.bahan}</strong> • Ukuran: <strong>{data.ukuran}</strong> • Stok: <strong>{data.stok} pcs</strong>
                </p>

                <div className="product-footer">
                  <span className="product-price">Rp {data.harga.toLocaleString("id-ID")}</span>
                  <a href={`/detail/${data.id}`} className="btn-primary-sogan">
                    Lihat Detail &amp; Beli →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div id="catalogEmptyNotice" className="alert-box" style={{ display: "none", marginTop: "2rem" }}>
          Tidak ditemukan koleksi batik yang sesuai dengan pencarian Anda.
        </div>
      </section>

      {/* CULTURAL HERITAGE / ABOUT US SECTION (#tentang) */}
      <section id="tentang" className="about-section">
        <div className="about-inner">
          <div className="section-header">
            <div>
              <span className="eyebrow-gold">Tentang Kami • Warisan Budaya UNESCO</span>
              <h2 className="section-title">Tentang Pesona Batik Pekalongan</h2>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <CraftButton className="btn-primary-sogan">Lihat Tahapan Membatik</CraftButton>
              <ConsultButton motif="Buketan" className="action-link" style={{ padding: "0.7rem 1.2rem" }}>
                Konsultasi Pesanan →
              </ConsultButton>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-story">
              <h3 className="about-subtitle">Menjaga Ketekunan Tangan Pembatik Pesisir Kampung Kauman</h3>
              <p>
                <strong>Pesona Batik Pekalongan (Atelier Pekalongan)</strong> hadir sebagai ruang kurasi batik tulis dan cap asli dari jantung Kota Pekalongan, Jawa Tengah. Kami bekerja langsung bersama pengrajin lokal untuk merawat tradisi canting tembaga dan pencelupan warna soga alam yang diwariskan lintas generasi.
              </p>
              <p>
                Berbeda dari batik pedalaman yang cenderung monokromatis, batik pesisir Pekalongan merayakan akulturasi budaya melalui perpaduan warna yang hidup, detail <em>isen-isen cecek</em> (titik malam) yang rapat, serta penggunaan kain Katun Primisima dan Mori Sutra pilihan.
              </p>

              <div className="about-stats">
                <div className="stat-item">
                  <span className="stat-num">100%</span>
                  <span className="stat-label">Karya Pengrajin Lokal</span>
                </div>
                <div className="stat-item">
                  <span className="stat-num">3 Tahap</span>
                  <span className="stat-label">Nyoret, Medel, Nglorod</span>
                </div>
                <div className="stat-item">
                  <span className="stat-num">Asli</span>
                  <span className="stat-label">Katun Primisima &amp; Sutra</span>
                </div>
              </div>

              <div className="about-workshop-box">
                <strong>Galeri &amp; Rumah Produksi</strong>
                <span>Kampung Batik Kauman, Jl. Hayam Wuruk No. 48, Kota Pekalongan, Jawa Tengah 51127 • Buka Setiap Hari (08.00 – 20.00 WIB)</span>
              </div>
            </div>

            <div className="about-pillars">
              <div className="pillar-card">
                <h4 className="pillar-title">Motif Jlamprang — Filosofi Geometris</h4>
                <p className="pillar-desc">Terinspirasi dari tenun patola dan kosmologi bintang teratai, melambangkan keharmonisan hubungan manusia dengan alam semesta.</p>
              </div>
              <div className="pillar-card">
                <h4 className="pillar-title">Motif Tujuh Rupa — Kekayaan Hayati</h4>
                <p className="pillar-desc">Memadukan ragam flora dan fauna pesisir dalam sapuan warna cerah sebagai simbol keterbukaan budaya masyarakat pelabuhan Pekalongan.</p>
              </div>
              <div className="pillar-card">
                <h4 className="pillar-title">Motif Buketan Pesisir — Keanggunan Klasik</h4>
                <p className="pillar-desc">Rangkaian bunga mekar dengan detail burung hong dan kupu-kupu yang melambangkan kebahagiaan, kemakmuran, serta keanggunan abadi.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
