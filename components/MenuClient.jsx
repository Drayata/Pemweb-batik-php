"use client";
import { toggleDrawer, toggleModal, openConsultWithMotif, submitConsultation } from "../lib/script.js";

export default function MenuClient({ whatsapp, whatsappTampil, alamat }) {
  return (
    <>
      <input type="hidden" id="nomorToko" value={whatsapp} readOnly />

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
            <a href="/katalog" className="btn-glass hide-mobile">Katalog</a>
            <a href="/#tentang" className="btn-glass hide-mobile">Tentang</a>
          </div>

          <div className="nav-center">
            <a href="/" className="brand-wordmark">
              ATELIER PEKALONGAN
              <span className="brand-sub">Pesona Batik Pekalongan</span>
            </a>
          </div>

          <div className="nav-right">
            <button type="button" className="btn-glass" onClick={() => openConsultWithMotif()} aria-label="Tanya via WhatsApp">
              <span>TANYA<span className="hide-mobile"> VIA WHATSAPP</span></span>
              <span className="arrow-shift hide-mobile">→</span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Out Navigation Drawer */}
      <div id="menu-drawer" className="drawer-overlay">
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
              <a href="/katalog" onClick={() => toggleDrawer(false)}>
                <span>Belanja Batik</span>
              </a>
            </li>
            <li>
              <a href="/#tentang" onClick={() => toggleDrawer(false)}>
                <span>Tentang Kami</span>
              </a>
            </li>
            <li>
              <a href="#proses" onClick={(e) => { e.preventDefault(); toggleDrawer(false); toggleModal("craft-modal", true); }}>
                <span>Tahapan Membatik</span>
              </a>
            </li>
            <li>
              <a href="/panduan"><span>Panduan &amp; Perawatan</span></a>
            </li>
            <li>
              <a href="/kontak"><span>Kontak &amp; Galeri</span></a>
            </li>
            <li>
              <a href="#konsultasi" onClick={(e) => { e.preventDefault(); toggleDrawer(false); openConsultWithMotif(); }}>
                <span>Tanya via WhatsApp</span>
              </a>
            </li>
          </ul>

          <div className="drawer-footer">
            <strong style={{ color: "#FFFFFF", letterSpacing: "0.14em", textTransform: "uppercase", display: "block", marginBottom: "0.25rem" }}>
              Galeri Pesona Batik Pekalongan
            </strong>
            {alamat}<br />
            WhatsApp: {whatsappTampil}
          </div>
        </aside>
      </div>

      {/* Bespoke Consultation Modal */}
      <div id="consult-modal" className="modal-overlay">
        <div className="modal-backdrop" onClick={() => toggleModal("consult-modal", false)}></div>
        <div className="modal-box">
          <div className="modal-header">
            <div>
              <span className="eyebrow-gold">Stok, Ukuran, atau Pesanan Khusus</span>
              <h2 className="modal-title">Tanya via WhatsApp</h2>
            </div>
            <button type="button" className="btn-glass" aria-label="Tutup" onClick={() => toggleModal("consult-modal", false)}>×</button>
          </div>

          <div id="consult-success" className="alert-box alert-success" style={{ display: "none" }}></div>

          <form onSubmit={submitConsultation}>
            <div className="form-group">
              <label htmlFor="consult-nama">Nama Anda</label>
              <input type="text" id="consult-nama" className="form-control" placeholder="Contoh: R.A. Kartini" required />
            </div>
            <div className="form-group">
              <label htmlFor="consult-motif">Motif yang Dicari</label>
              <select id="consult-motif" className="form-control">
                <option value="Minta rekomendasi">Belum tahu, minta rekomendasi</option>
                <option value="Jlamprang">Motif Jlamprang</option>
                <option value="Tujuh Rupa">Motif Tujuh Rupa</option>
                <option value="Buketan">Motif Buketan</option>
                <option value="Mega Mendung">Motif Mega Mendung</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="consult-catatan">Kebutuhan Anda</label>
              <textarea id="consult-catatan" className="form-control" rows={3} placeholder="Contoh: kemeja ukuran L untuk acara kantor, sarimbit keluarga"></textarea>
            </div>
            <button type="submit" className="btn-glass btn-solid" style={{ width: "100%", padding: "1rem" }}>
              <span>Buka WhatsApp</span>
              <span className="arrow-shift">→</span>
            </button>
          </form>
        </div>
      </div>

      {/* Craft Process Showcase Modal */}
      <div id="craft-modal" className="modal-overlay">
        <div className="modal-backdrop" onClick={() => toggleModal("craft-modal", false)}></div>
        <div className="modal-box modal-wide">
          <div className="modal-header">
            <div>
              <span className="eyebrow-gold">Cara Batik Tulis Dibuat</span>
              <h2 className="modal-title">Tiga Tahap Membatik</h2>
            </div>
            <button type="button" className="btn-glass" aria-label="Tutup" onClick={() => toggleModal("craft-modal", false)}>×</button>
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
