import { redirect } from "next/navigation";
import Menu from "../../components/Menu.jsx";
import Footer from "../../components/Footer.jsx";
import { getUser } from "../../lib/auth.js";
import { login } from "../admin/actions.js";

export const metadata = { title: "Login Admin — Pesona Batik Pekalongan", robots: { index: false } };

export default async function Login({ searchParams }) {
  if (await getUser()) redirect("/admin");
  const { error } = await searchParams;

  return (
    <div className="subpage-body">
      <Menu />

      <main className="page-container">
        <div className="auth-card">
          <span className="eyebrow-gold">Portal Pengelola</span>
          <h1 className="section-title" style={{ fontSize: "2.25rem", marginBottom: "0.5rem" }}>Login Admin</h1>
          <p style={{ fontSize: "0.85rem", color: "rgba(38, 33, 29, 0.72)", marginBottom: "1.5rem" }}>
            Masuk untuk mengelola katalog produk Pesona Batik Pekalongan.
          </p>

          {error && <div className="alert-box">Username atau Password salah! Silakan coba kembali.</div>}

          <form action={login}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input type="text" id="username" name="username" className="form-control" placeholder="Masukkan username" required />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input type="password" id="password" name="password" className="form-control" placeholder="Masukkan password" required />
            </div>

            <button type="submit" className="btn-primary-sogan" style={{ width: "100%", padding: "0.9rem", marginTop: "0.5rem" }}>
              Masuk ke Dashboard Admin
            </button>
          </form>

          <div style={{ marginTop: "1.5rem", paddingTop: "1.25rem", borderTop: "1px solid rgba(74, 44, 17, 0.14)", fontSize: "0.82rem", display: "flex", justifyContent: "space-between" }}>
            <div></div>
            <a href="/katalog" style={{ color: "var(--sogan-gold)", fontWeight: 600 }}>← Katalog Publik</a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
