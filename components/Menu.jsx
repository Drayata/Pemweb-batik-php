"use client";
import { toggleDrawer, toggleModal, openConsultWithMotif, submitConsultation } from "../lib/script.js";

export default function Menu() {
  return (
    <>
      {/* Analog Film Grain Overlay */}
      <svg className="grain-overlay" aria-hidden="true">
        <filter id="atelier-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#atelier-grain)" />
      </svg>

      {/* Top Perimeter Navigation Header */}
      <header className="perimeter-header">
        <div className="nav-container">
          <div className="nav-left">
            <button type="button" className="btn-glass" onClick={() => toggleDrawer(true)} aria-label="Buka Menu">
              <span className="hamburger-lines">
                <span></span>
                <span></span>
              </span>
              <span>MENU</span>
            </button>
            <a href="/#katalog" className="btn-glass hide-mobile">Katalog</a>
            <a href="/#tentang" className="btn-glass hide-mobile">Tentang</a>
          </div>

          <div className="nav-center">
            <a href="/" className="brand-wordmark">
              ATELIER PEKALONGAN
              <span className="brand-sub">Pesona Batik Pekalongan</span>
            </a>
          </div>

          <div className="nav-right">
            <button type="button" className="btn-glass" onClick={() => openConsultWithMotif("Jlamprang")}>
              <span className="hide-mobile">KONSULTASI PESANAN</span>
              <span className="arrow-shift">→</span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Out Navigation Drawer */}
      <div id="menu-drawer" className="drawer-overlay" aria-hidden="true">
        <div id="menu-backdrop" className="drawer-backdrop" onClick={() => toggleDrawer(false)}></div>
        <aside id="menu-panel" className="drawer-panel">
          <div className="drawer-header">
            <div>
              <span className="brand-wordmark" style={{ fontSize: "1.25rem" }}>ATELIER PEKALONGAN</span>
              <span className="brand-sub">Pesona Batik Pekalongan</span>
            </div>
            <button type="button" className="btn-glass" onClick={() => toggleDrawer(false)}>TUTUP ×</button>
          </div>

          <ul className="drawer-nav">
            <li>
              <a href="/#katalog" onClick={() => toggleDrawer(false)}>
                <span>Katalog Koleksi Batik</span>
              </a>
            </li>
            <li>
              <a href="/#tentang" onClick={() => toggleDrawer(false)}>
                <span>Tentang &amp; Warisan Pesisir</span>
              </a>
            </li>
            <li>
              <a href="#proses" onClick={(e) => { e.preventDefault(); toggleDrawer(false); toggleModal("craft-modal", true); }}>
                <span>Proses Canting &amp; Warna Alam</span>
              </a>
            </li>
            <li>
              <a href="#konsultasi" onClick={(e) => { e.preventDefault(); toggleDrawer(false); openConsultWithMotif("Jlamprang"); }}>
                <span>Konsultasi Pesanan</span>
              </a>
            </li>
          </ul>

          <div className="drawer-footer">
            <strong style={{ color: "#FFFFFF", letterSpacing: "0.14em", textTransform: "uppercase", display: "block", marginBottom: "0.25rem" }}>
              Galeri Pesona Batik Pekalongan
            </strong>
            Kampung Batik Kauman, Jl. Hayam Wuruk No. 48, Kota Pekalongan, Jawa Tengah 51127<br />
            WhatsApp Konsultasi: +62 812-3456-7890
          </div>
        </aside>
      </div>

      {/* Bespoke Consultation Modal */}
      <div id="consult-modal" className="modal-overlay" aria-hidden="true">
        <div className="modal-backdrop" onClick={() => toggleModal("consult-modal", false)}></div>
        <div className="modal-box">
          <div className="modal-header">
            <div>
              <span className="eyebrow-gold">Layanan Eksklusif Atelier</span>
              <h3 className="modal-title">Konsultasi Pesanan Batik</h3>
            </div>
            <button type="button" className="btn-glass" onClick={() => toggleModal("consult-modal", false)}>×</button>
          </div>

          <div id="consult-success" className="alert-box alert-success" style={{ display: "none" }}></div>

          <form onSubmit={submitConsultation}>
            <div className="form-group">
              <label htmlFor="consult-nama">Nama Lengkap</label>
              <input type="text" id="consult-nama" className="form-control" placeholder="Contoh: R.A. Kartini" required />
            </div>
            <div className="form-group">
              <label htmlFor="consult-motif">Pilihan Motif Pesisir</label>
              <select id="consult-motif" className="form-control">
                <option value="Jlamprang">Motif Jlamprang Eksklusif</option>
                <option value="Tujuh Rupa">Motif Tujuh Rupa Pesisir</option>
                <option value="Buketan">Motif Buketan Klasik</option>
                <option value="Mega Mendung">Motif Mega Mendung Pesisir</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="consult-catatan">Kebutuhan Ukuran / Kain</label>
              <textarea id="consult-catatan" className="form-control" rows={3} placeholder="Kemeja Tulis Sutra ukuran L / Sarimbit Keluarga..."></textarea>
            </div>
            <button type="submit" className="btn-glass" style={{ width: "100%", padding: "0.9rem" }}>
              <span>KIRIM KONSULTASI VIA WHATSAPP</span>
              <span className="arrow-shift">→</span>
            </button>
          </form>
        </div>
      </div>

      {/* Craft Process Showcase Modal */}
      <div id="craft-modal" className="modal-overlay" aria-hidden="true">
        <div className="modal-backdrop" onClick={() => toggleModal("craft-modal", false)}></div>
        <div className="modal-box modal-wide">
          <div className="modal-header">
            <div>
              <span className="eyebrow-gold">Mahakarya Tangan Pengrajin Pekalongan</span>
              <h3 className="modal-title">Tiga Tahap Tradisi Batik Tulis</h3>
            </div>
            <button type="button" className="btn-glass" onClick={() => toggleModal("craft-modal", false)}>×</button>
          </div>

          <div className="craft-steps-grid">
            <div className="craft-step-card">
              <h4 className="craft-step-title">Nyoret &amp; Canting</h4>
              <p className="craft-step-desc">Tahap awal melukis pola di atas kain mori primisima atau sutra menggunakan malam (lilin) panas dan canting tembaga berukir halus untuk membentuk detail isen-isen cecek.</p>
            </div>
            <div className="craft-step-card">
              <h4 className="craft-step-title">Medel &amp; Nyoga</h4>
              <p className="craft-step-desc">Tahap pewarnaan berlapis menggunakan pewarna alam soga kayu tingi, jambal, tegeran, serta fermentasi daun tarum (indigo) khas pesisir Pekalongan.</p>
            </div>
            <div className="craft-step-card">
              <h4 className="craft-step-title">Nglorod</h4>
              <p className="craft-step-desc">Tahap penyelesaian berupa peluruhan lilin malam dalam air mendidih hingga menampakkan kontras garis motif yang tajam, dilanjutkan penjemuran teduh alami.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
