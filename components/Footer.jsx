export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <strong style={{ color: "#FFFFFF", letterSpacing: "0.16em", textTransform: "uppercase" }}>
            Pesona Batik Pekalongan — Atelier Pekalongan
          </strong>
          <p style={{ marginTop: "0.25rem" }}>Katalog Resmi &amp; Sistem Informasi Manajemen Batik Khas Pekalongan</p>
        </div>
        <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
          <a href="/">Katalog</a>
          <a href="/#tentang">Tentang Kami</a>
        </div>
        <div>© {new Date().getFullYear()} Pesona Batik Pekalongan. All rights reserved.</div>
      </div>
    </footer>
  );
}
