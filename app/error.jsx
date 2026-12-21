"use client";

// Tanpa Menu/Footer: keduanya membaca database, yang bisa jadi penyebab error ini.
export default function ErrorPage({ retry }) {
  return (
    <main className="page-container">
      <h1 className="section-title">Situs Sedang Bermasalah</h1>
      <p style={{ margin: "1rem 0 1.75rem" }}>Halaman belum bisa dimuat. Coba lagi dalam beberapa saat.</p>
      <button type="button" className="btn-primary-sogan" onClick={() => retry()}>Coba Lagi</button>
    </main>
  );
}
