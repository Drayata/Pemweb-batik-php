import Menu from "../../components/Menu.jsx";
import Footer from "../../components/Footer.jsx";
import { ConsultButton } from "../../components/Client.jsx";
import { getToko } from "../../lib/toko.js";

export const metadata = {
  title: "Cara Merawat & Memesan Batik — Pesona Batik Pekalongan",
  description: "Cara mencuci, menjemur, menyetrika, dan menyimpan batik agar warnanya awet. Plus beda batik tulis dan cap, cara bayar, dan pesanan khusus.",
  alternates: { canonical: "/panduan" },
};

const PERAWATAN = [
  ["Mencuci", "Cuci dengan tangan memakai lerak atau sabun lembut dan air dingin. Pisahkan dari pakaian lain pada pencucian pertama. Hindari pemutih dan mesin cuci."],
  ["Menjemur", "Jangan diperas kuat. Gantung di tempat teduh yang berangin, karena sinar matahari langsung memudarkan warna."],
  ["Menyetrika", "Setrika dengan suhu rendah dari sisi dalam, atau lapisi dengan kain. Untuk sutra, gunakan suhu paling rendah."],
  ["Menyimpan", "Simpan di tempat kering. Bungkus kapur barus dengan kain agar tidak menyentuh batik, dan jangan semprotkan parfum langsung ke kain."],
];

const TANYA = [
  ["Bagaimana cara membayar?", "Situs ini tidak memproses pembayaran. Cara pembayaran dan ongkos kirim disepakati di WhatsApp setelah stok dipastikan tersedia."],
  ["Apa beda batik tulis dan batik cap?", "Batik tulis digambar tangan dengan canting, sehingga setiap lembar sedikit berbeda. Batik cap memakai stempel tembaga, sehingga polanya lebih seragam dan pengerjaannya lebih cepat."],
  ["Apakah bisa memesan ukuran atau motif khusus?", "Bisa dikonsultasikan. Tekan tombol Tanya via WhatsApp, pilih motif, lalu tulis ukuran atau kain yang Anda butuhkan."],
  ["Apakah nama dan alamat saya disimpan di situs ini?", "Tidak. Isi formulir hanya dipakai untuk menyusun pesan WhatsApp di perangkat Anda dan tidak disimpan di database situs."],
];

export default async function Panduan() {
  const { pengiriman, retur } = await getToko();
  const tanya = [
    ...TANYA,
    ...(pengiriman ? [["Bagaimana pengirimannya?", pengiriman]] : []),
    ...(retur ? [["Apakah barang bisa ditukar atau dikembalikan?", retur]] : []),
  ];

  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div className="section-header">
          <div>
            <span className="eyebrow-gold">Agar Warnanya Awet</span>
            <h1 className="section-title">Cara Merawat dan Memesan Batik</h1>
          </div>
          <a href="/#cara-pesan" className="action-link" style={{ padding: "0.7rem 1.2rem" }}>Lihat Cara Memesan →</a>
        </div>

        <section className="guide-section">
          <h2 className="guide-title">Cara Merawat Batik</h2>
          <dl>
            {PERAWATAN.map(([judul, isi]) => (
              <div key={judul} className="guide-row">
                <dt>{judul}</dt>
                <dd>{isi}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="guide-section">
          <h2 className="guide-title">Tanya Jawab Pemesanan</h2>
          <div>
            {tanya.map(([judul, isi]) => (
              <details key={judul} className="guide-row">
                <summary>{judul}</summary>
                <p>{isi}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="cta-row">
          <a href="/katalog" className="btn-primary-sogan btn-lg">Belanja Batik →</a>
          <ConsultButton className="action-link btn-lg">Tanya via WhatsApp</ConsultButton>
        </div>
      </main>

      <Footer />
    </div>
  );
}
