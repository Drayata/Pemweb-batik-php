import Image from "next/image";
import Menu from "../../components/Menu.jsx";
import Footer from "../../components/Footer.jsx";
import JsonLd from "../../components/JsonLd.jsx";
import { ConsultButton } from "../../components/Client.jsx";
import { fotoUrl, skemaToko } from "../../lib/seo.js";
import { fotoToko } from "../../lib/foto.js";
import { getToko } from "../../lib/toko.js";
import { formatWa } from "../../lib/wa.js";

export const metadata = {
  title: "Kontak & Lokasi Toko Batik — Pesona Batik Pekalongan",
  description: "Kunjungi galeri batik kami di Pekalongan atau pesan lewat WhatsApp. Lihat alamat, jam buka, dan petunjuk arah.",
  alternates: { canonical: "/kontak" },
};

export default async function Kontak() {
  const toko = await getToko();
  const { whatsapp, email, instagram, alamat, jam_buka } = toko;
  const peta = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alamat)}`;
  const foto = await fotoToko("toko.jpg");

  return (
    <div className="subpage-body">
      <JsonLd data={skemaToko(toko)} />
      <Menu />

      <main className="page-container">
        <div className="detail-grid">
          <div className="detail-image-box">
            <Image src={fotoUrl(foto || "Coastal Buketan Batik Display.png")} alt={foto ? "Toko Pesona Batik Pekalongan" : "Kain batik Buketan pada gawangan kayu jati"} width={1672} height={941} sizes="(max-width: 1023px) 100vw, 560px" />
          </div>

          <div>
            <span className="eyebrow-gold">Galeri &amp; Rumah Produksi</span>
            <h1 className="section-title" style={{ marginBottom: "1.5rem" }}>Kunjungi Galeri Batik Kami di Pekalongan</h1>

            <dl style={{ marginBottom: "1.75rem" }}>
              <div className="guide-row">
                <dt>Alamat</dt>
                <dd>{alamat}</dd>
              </div>
              <div className="guide-row">
                <dt>Jam Buka</dt>
                <dd>{jam_buka}</dd>
              </div>
              <div className="guide-row">
                <dt>WhatsApp</dt>
                <dd><a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">{formatWa(whatsapp)}</a></dd>
              </div>
              {email && (
                <div className="guide-row">
                  <dt>Email</dt>
                  <dd><a href={`mailto:${email}`}>{email}</a></dd>
                </div>
              )}
              {instagram && (
                <div className="guide-row">
                  <dt>Instagram</dt>
                  <dd><a href={`https://www.instagram.com/${instagram}`} target="_blank" rel="noreferrer">@{instagram}</a></dd>
                </div>
              )}
            </dl>

            <div className="cta-row">
              <ConsultButton className="btn-primary-sogan btn-lg">Tanya via WhatsApp →</ConsultButton>
              <a href={peta} target="_blank" rel="noreferrer" className="action-link btn-lg">Petunjuk Arah</a>
            </div>
          </div>
        </div>

        <section className="page-section">
          <h2 className="guide-title">Lokasi di Peta</h2>
          <iframe
            className="map-frame"
            src={`https://www.google.com/maps?q=${encodeURIComponent(alamat)}&output=embed`}
            title={`Peta lokasi: ${alamat}`}
            loading="lazy"
          ></iframe>
        </section>
      </main>

      <Footer />
    </div>
  );
}
