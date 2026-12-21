import Menu from "../../components/Menu.jsx";
import Footer from "../../components/Footer.jsx";
import OrderSteps from "../../components/OrderSteps.jsx";
import { ConsultButton } from "../../components/Client.jsx";
import { baris } from "../../lib/teks.js";
import { getToko } from "../../lib/toko.js";

export const metadata = {
  title: "Cara Pesan, Panduan Ukuran & Perawatan Batik — Pesona Batik Pekalongan",
  description: "Langkah memesan batik, panduan ukuran kemeja dan blouse, aturan retur, serta cara mencuci dan menyimpan batik agar warnanya awet.",
  alternates: { canonical: "/panduan" },
};

const PERAWATAN = [
  ["Mencuci", "Cuci dengan tangan memakai lerak atau sabun lembut dan air dingin. Pisahkan dari pakaian lain pada pencucian pertama. Hindari pemutih dan mesin cuci."],
  ["Menjemur", "Jangan diperas kuat. Gantung di tempat teduh yang berangin, karena sinar matahari langsung memudarkan warna."],
  ["Menyetrika", "Setrika dengan suhu rendah dari sisi dalam, atau lapisi dengan kain. Untuk sutra, gunakan suhu paling rendah."],
  ["Menyimpan", "Simpan di tempat kering. Bungkus kapur barus dengan kain agar tidak menyentuh batik, dan jangan semprotkan parfum langsung ke kain."],
];

const TANYA = [
  ["Bagaimana cara membayar?", "Pilih QRIS, e-wallet, atau transfer bank saat checkout. Kode atau nomor rekeningnya kami kirim di WhatsApp setelah stok dan ongkos kirim pasti. Situs ini tidak memproses pembayaran."],
  ["Apa beda batik tulis dan batik cap?", "Batik tulis digambar tangan dengan canting, sehingga setiap lembar sedikit berbeda. Batik cap memakai stempel tembaga, sehingga polanya lebih seragam dan pengerjaannya lebih cepat."],
  ["Apakah bisa memesan ukuran atau motif khusus?", "Bisa dikonsultasikan. Tekan tombol Tanya via WhatsApp, pilih motif, lalu tulis ukuran atau kain yang Anda butuhkan. Untuk jumlah besar, buka halaman Seragam & Grosir."],
  ["Apakah nama dan alamat saya disimpan di situs ini?", "Tidak. Isi formulir hanya dipakai untuk menyusun pesan WhatsApp di perangkat Anda. Isi keranjang disimpan di browser Anda, bukan di database situs."],
];

export default async function Panduan() {
  const { pengiriman, retur, panduan_ukuran } = await getToko();
  const ukuran = baris(panduan_ukuran);
  const tanya = [
    ...TANYA,
    ...(pengiriman ? [["Bagaimana pengirimannya?", pengiriman]] : []),
    ["Apakah barang bisa ditukar atau dikembalikan?", retur || "Hubungi kami di WhatsApp sebelum batik dipakai atau dicuci, dan sertakan foto barangnya. Syarat penukaran kami jelaskan di chat."],
  ];

  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div className="section-header">
          <div>
            <span className="eyebrow-gold">Sebelum dan Sesudah Membeli</span>
            <h1 className="section-title">Cara Pesan dan Tanya Jawab</h1>
          </div>
        </div>

        <section className="page-section">
          <h2 className="guide-title">Langkah Memesan</h2>
          <OrderSteps />
        </section>

        {ukuran.length > 0 && (
          <section id="ukuran" className="guide-section">
            <div>
              <h2 className="guide-title">Panduan Ukuran</h2>
              <p className="pillar-desc">
                Ukur baju yang pas di badan Anda dalam posisi rata. Lingkar dada adalah lebar dada dikali dua. Ukuran jadi bisa berbeda 1–2 cm.
              </p>
            </div>
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>{["Model", "Ukuran", "Lingkar Dada", "Panjang"].map((k) => <th key={k} scope="col">{k}</th>)}</tr>
                </thead>
                <tbody>
                  {ukuran.map(([model, nama, dada, panjang]) => (
                    <tr key={`${model}-${nama}`}><td>{model}</td><td>{nama}</td><td>{dada} cm</td><td>{panjang} cm</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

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
          <a href="/katalog" className="btn-primary-sogan btn-lg">Lihat Koleksi →</a>
          <ConsultButton className="action-link btn-lg">Tanya via WhatsApp</ConsultButton>
        </div>
      </main>

      <Footer />
    </div>
  );
}
