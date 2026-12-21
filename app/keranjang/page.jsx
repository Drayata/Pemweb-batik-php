import Menu from "../../components/Menu.jsx";
import Footer from "../../components/Footer.jsx";
import { Checkout } from "../../components/Keranjang.jsx";
import { query } from "../../lib/db.js";
import { bacaTarif } from "../../lib/teks.js";
import { getToko } from "../../lib/toko.js";

export const metadata = {
  title: "Keranjang & Checkout — Pesona Batik Pekalongan",
  description: "Periksa pesanan batik Anda, pilih cara pembayaran, lalu kirim lewat WhatsApp tanpa daftar akun.",
  robots: { index: false },
};

export default async function Keranjang() {
  const { ongkir, whatsapp } = await getToko();
  // shortcut: semua produk dikirim ke browser, ambil per id jika katalog sudah ratusan produk.
  const produk = await query("SELECT id, nama_batik, harga, stok, gambar, foto_model FROM produk");

  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div className="section-header">
          <div>
            <span className="eyebrow-gold">Tanpa Daftar Akun</span>
            <h1 className="section-title">Keranjang dan Checkout</h1>
          </div>
        </div>
        <Checkout produk={produk} tarif={bacaTarif(ongkir)} whatsapp={whatsapp} />
      </main>

      <Footer />
    </div>
  );
}
