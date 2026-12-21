import { getToko } from "../lib/toko.js";
import { formatWa } from "../lib/wa.js";

export default async function Footer() {
  const toko = await getToko();
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <strong style={{ color: "#FFFFFF", letterSpacing: "0.16em", textTransform: "uppercase" }}>
            Pesona Batik Pekalongan — Atelier Pekalongan
          </strong>
          <p style={{ marginTop: "0.25rem" }}>{toko.alamat}</p>
          <p>{toko.jam_buka} • WhatsApp <a href={`https://wa.me/${toko.whatsapp}`} target="_blank" rel="noreferrer">{formatWa(toko.whatsapp)}</a></p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem 1.5rem", alignItems: "center" }}>
          <a href="/katalog">Koleksi</a>
          <a href="/seragam">Seragam &amp; Grosir</a>
          <a href="/tentang">Tentang Kami</a>
          <a href="/panduan">Cara Pesan &amp; FAQ</a>
          <a href="/kontak">Kontak &amp; Lokasi</a>
        </div>
        <div>© {new Date().getFullYear()} Pesona Batik Pekalongan. Hak cipta dilindungi.</div>
      </div>
    </footer>
  );
}
