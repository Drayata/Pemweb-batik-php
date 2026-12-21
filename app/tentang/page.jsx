import Image from "next/image";
import Menu from "../../components/Menu.jsx";
import Footer from "../../components/Footer.jsx";
import OrderSteps from "../../components/OrderSteps.jsx";
import { ConsultButton } from "../../components/Client.jsx";
import { fotoToko } from "../../lib/foto.js";
import { fotoUrl } from "../../lib/seo.js";
import { TAHAP } from "../../lib/tahap.js";
import { getToko } from "../../lib/toko.js";

export const metadata = {
  title: "Tentang Kami & Proses Membatik — Pesona Batik Pekalongan",
  description: "Kenali Pesona Batik Pekalongan, tahapan membatik dengan canting dan pewarna alam, serta motif Jlamprang, Tujuh Rupa, dan Buketan.",
  alternates: { canonical: "/tentang" },
};

const MOTIF = [
  ["Motif Jlamprang: Geometris dan Tegas", "Terinspirasi dari kain patola, dengan susunan bintang dan teratai yang teratur. Pas untuk Anda yang ingin tampil rapi tanpa motif bunga."],
  ["Motif Tujuh Rupa: Cerah dan Ramai", "Flora dan fauna pesisir dalam warna cerah, hasil pertemuan budaya di kota pelabuhan. Pilihan untuk busana yang ingin jadi pusat perhatian."],
  ["Motif Buketan: Bunga yang Anggun", "Namanya berasal dari kata “bouquet”, rangkaian bunga yang berkembang pada masa kolonial Belanda. Cocok untuk kebaya dan busana pesta."],
];

export default async function Tentang() {
  const { cerita, batikmark, alamat, jam_buka } = await getToko();
  const workshop = await fotoToko("workshop.jpg");

  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div className="section-header">
          <div>
            <span className="eyebrow-gold">Tentang Pesona Batik Pekalongan</span>
            <h1 className="section-title">Batik Pesisir dari Tangan Pengrajin</h1>
          </div>
        </div>

        <div className="about-grid">
          <Image
            className="page-photo"
            src={fotoUrl(workshop || "hero.jpg")}
            alt={workshop ? "Workshop Pesona Batik Pekalongan" : "Kain batik Pekalongan pada gawangan kayu, di samping canting dan malam"}
            width={1200}
            height={900}
            sizes="(max-width: 1023px) 100vw, 900px"
            preload
          />

          <div className="about-story">
            <h2 className="about-subtitle">{cerita ? "Cerita Pemilik" : "Dari Kampung Batik Kauman ke Lemari Anda"}</h2>
            {cerita ? (
              <p className="keep-lines">{cerita}</p>
            ) : (
              <>
                <p>
                  <strong>Pesona Batik Pekalongan (Atelier Pekalongan)</strong> menjual batik tulis dan batik cap dari Kota Pekalongan, Jawa Tengah. Kami bekerja langsung bersama pengrajin lokal yang masih memakai canting tembaga dan pewarna soga alam.
                </p>
                <p>
                  Batik pesisir Pekalongan dikenal lewat warnanya yang cerah dan <em>isen-isen cecek</em> (titik malam) yang rapat. Batik Indonesia sendiri diakui UNESCO sebagai warisan budaya takbenda sejak 2009.
                </p>
              </>
            )}
            <div className="about-workshop-box">
              <strong>Galeri &amp; Rumah Produksi</strong>
              <span>{alamat} • {jam_buka}</span>
            </div>
            {batikmark && (
              <div className="about-workshop-box">
                <strong>Bersertifikat Batikmark</strong>
                <span>Nomor sertifikat {batikmark}</span>
              </div>
            )}
          </div>
        </div>

        <section className="page-section">
          <h2 className="guide-title">Tiga Tahap Membatik</h2>
          <OrderSteps langkah={TAHAP} />
        </section>

        <section className="page-section">
          <h2 className="guide-title">Motif Khas Pekalongan</h2>
          <div className="pillar-grid">
            {MOTIF.map(([judul, isi]) => (
              <div key={judul} className="pillar-card">
                <h3 className="pillar-title">{judul}</h3>
                <p className="pillar-desc">{isi}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="cta-row">
          <a href="/katalog" className="btn-primary-sogan btn-lg">Lihat Koleksi →</a>
          <ConsultButton className="action-link btn-lg">Tanya via WhatsApp</ConsultButton>
        </div>
      </main>

      <Footer />
    </div>
  );
}
