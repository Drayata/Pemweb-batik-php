import Image from "next/image";
import Menu from "../../components/Menu.jsx";
import Footer from "../../components/Footer.jsx";
import OrderSteps from "../../components/OrderSteps.jsx";
import { QuoteForm } from "../../components/Client.jsx";
import { fotoUrl } from "../../lib/seo.js";
import { baris } from "../../lib/teks.js";
import { getToko } from "../../lib/toko.js";

export const metadata = {
  title: "Seragam Batik & Grosir Pekalongan — Pesona Batik Pekalongan",
  description: "Pesan seragam batik untuk kantor, sekolah, dan acara keluarga, atau batik grosir untuk toko. Lihat minimal order, alur, dan lama produksi.",
  alternates: { canonical: "/seragam" },
};

const ALUR = [
  ["Kirim Kebutuhan", "Isi formulir di halaman ini: jumlah, keperluan, dan tanggal pemakaian."],
  ["Pilih Motif dan Bahan", "Kami usulkan motif, teknik, dan bahan yang sesuai dengan anggaran Anda."],
  ["Setujui Penawaran", "Harga, jadwal, dan cara pembayaran disepakati tertulis di chat."],
  ["Produksi dan Kirim", "Batik dikerjakan sesuai daftar ukuran, lalu dikirim ke alamat Anda."],
];

const KEPERLUAN = [
  ["Kantor dan Instansi", "Seragam kerja dengan motif dan warna yang mengikuti identitas lembaga."],
  ["Sekolah dan Komunitas", "Ukuran campur dalam satu pesanan, sesuai daftar anggota."],
  ["Keluarga dan Acara", "Sarimbit untuk pernikahan, lamaran, dan hari raya."],
  ["Toko dan Reseller", "Stok kemeja, blouse, atau kain lembaran untuk dijual kembali."],
];

export default async function Seragam() {
  const { minimal_order, lama_produksi, klien, whatsapp } = await getToko();
  const daftarKlien = baris(klien);

  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div className="detail-grid">
          <div className="detail-image-box">
            <Image src={fotoUrl("Elegant Jlamprang Batik Portrait.png")} alt="Kemeja batik motif Jlamprang yang dipakai model" width={1672} height={941} sizes="(max-width: 1023px) 100vw, 900px" preload />
          </div>
          <div>
            <span className="eyebrow-gold">Pesanan Jumlah Besar</span>
            <h1 className="section-title">Seragam Batik dan Grosir</h1>
            <p className="page-lead">
              Satu motif untuk seluruh tim, keluarga, atau stok toko Anda. Kirim kebutuhannya, kami balas dengan penawaran di WhatsApp.
            </p>
            <dl className="page-facts">
              {minimal_order && <div className="guide-row"><dt>Minimal Order</dt><dd>{minimal_order}</dd></div>}
              {lama_produksi && <div className="guide-row"><dt>Lama Produksi</dt><dd>{lama_produksi}</dd></div>}
            </dl>
            <div className="cta-row">
              <a href="#penawaran" className="btn-primary-sogan btn-lg">Minta Penawaran ↓</a>
            </div>
          </div>
        </div>

        <section className="page-section">
          <h2 className="guide-title">Alur Pemesanan</h2>
          <OrderSteps langkah={ALUR} />
        </section>

        <section className="guide-section page-section">
          <h2 className="guide-title">Bisa Dipesan untuk</h2>
          <dl>
            {KEPERLUAN.map(([judul, isi]) => (
              <div key={judul} className="guide-row">
                <dt>{judul}</dt>
                <dd>{isi}</dd>
              </div>
            ))}
          </dl>
        </section>

        {daftarKlien.length > 0 && (
          <section className="guide-section">
            <h2 className="guide-title">Klien Kami</h2>
            <ul className="client-list">
              {daftarKlien.map(([nama]) => <li key={nama}>{nama}</li>)}
            </ul>
          </section>
        )}

        <section id="penawaran" className="guide-section">
          <div>
            <h2 className="guide-title">Minta Penawaran</h2>
            <p className="pillar-desc">Belum pasti jumlah atau motifnya? Tulis perkiraannya saja. Meminta penawaran tidak dikenai biaya.</p>
          </div>
          <div className="checkout-card">
            <QuoteForm whatsapp={whatsapp} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
