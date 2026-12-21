import Menu from "../components/Menu.jsx";
import Footer from "../components/Footer.jsx";

export const metadata = { title: "Halaman Tidak Ditemukan — Pesona Batik Pekalongan" };

export default function NotFound() {
  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <h1 className="section-title">Halaman Tidak Ditemukan</h1>
        <p style={{ margin: "1rem 0 1.75rem" }}>Alamat ini salah, atau produknya sudah tidak ada di katalog.</p>
        <a href="/katalog" className="btn-primary-sogan">Kembali ke Katalog</a>
      </main>

      <Footer />
    </div>
  );
}
