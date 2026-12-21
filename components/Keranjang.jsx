"use client";
import Image from "next/image";
import { useMemo, useState, useSyncExternalStore } from "react";
import { hapus, hitung, pesanPesanan, tambah, uraikan } from "../lib/keranjang.js";
import { fotoUrl, rupiah } from "../lib/seo.js";

const KUNCI = "keranjang";
const PEMBAYARAN = [
  ["QRIS", "Pindai satu kode dari aplikasi bank atau e-wallet"],
  ["E-Wallet", "Kirim saldo ke nomor e-wallet toko"],
  ["Transfer Bank", "Transfer ke rekening toko"],
];

// Keranjang hanya disimpan di browser pembeli.
function langganan(kabari) {
  window.addEventListener("storage", kabari);
  window.addEventListener(KUNCI, kabari);
  return () => {
    window.removeEventListener("storage", kabari);
    window.removeEventListener(KUNCI, kabari);
  };
}

function simpan(isi) {
  localStorage.setItem(KUNCI, JSON.stringify(isi));
  window.dispatchEvent(new Event(KUNCI));
}

function useKeranjang() {
  const teks = useSyncExternalStore(langganan, () => localStorage.getItem(KUNCI) ?? "", () => null);
  return { isi: useMemo(() => uraikan(teks), [teks]), siap: teks !== null };
}

export function CartLink() {
  const { isi } = useKeranjang();
  const jumlah = isi.reduce((n, i) => n + i.jumlah, 0);
  return (
    <a href="/keranjang" className="btn-glass" aria-label={`Keranjang, ${jumlah} barang`}>
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <path d="M2.5 5.5h11l-.8 8.5H3.3zM5.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5" />
      </svg>
      <span className="hide-compact">Keranjang</span>
      {jumlah > 0 && <span>{jumlah}</span>}
    </a>
  );
}

export function AddToCartForm({ id, harga, stok, ukuran }) {
  const { isi } = useKeranjang();
  const [jumlah, setJumlah] = useState(1);
  const [masuk, setMasuk] = useState(false);

  function kirim(e) {
    e.preventDefault();
    const pesan = e.nativeEvent.submitter?.value === "pesan";
    simpan(tambah(isi, { id, ukuran: new FormData(e.currentTarget).get("ukuran"), jumlah }, pesan));
    if (pesan) window.location.href = "/keranjang";
    else setMasuk(true);
  }

  return (
    <form onSubmit={kirim}>
      <div className="form-pair">
        <div className="form-group">
          <label htmlFor="ukuran">Pilih Ukuran</label>
          <select id="ukuran" name="ukuran" className="form-control" required>
            {ukuran.map((u) => <option key={u}>{u}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="jumlah">Jumlah (pcs)</label>
          <input type="number" id="jumlah" className="form-control" defaultValue={1} min={1} max={stok} onChange={(e) => setJumlah(e.target.valueAsNumber || 1)} required />
        </div>
      </div>

      <dl className="total-list">
        <div className="total-final">
          <dt>Total, belum termasuk ongkir</dt>
          <dd>{rupiah(harga * jumlah)}</dd>
        </div>
      </dl>

      <div className="stack-buttons">
        <button type="submit" value="pesan" className="btn-primary-sogan btn-lg">Pesan Sekarang →</button>
        <button type="submit" value="tambah" className="action-link btn-lg">Tambah ke Keranjang</button>
      </div>
      <p role="status" className="checkout-note">
        {masuk && <>Batik sudah masuk keranjang. <a href="/keranjang" className="link-button">Lihat keranjang</a></>}
      </p>
    </form>
  );
}

export function Checkout({ produk, tarif, whatsapp }) {
  const { isi, siap } = useKeranjang();
  const [wilayah, setWilayah] = useState("");
  const [terkirim, setTerkirim] = useState(false);

  if (!siap) return <p role="status">Memuat keranjang…</p>;

  const pesanan = hitung(isi, produk, tarif.find((t) => t.wilayah === wilayah));
  const { baris, jumlah, subtotal, ongkir, total, kurang } = pesanan;

  if (!baris.length) {
    return (
      <section className="cta-band cart-empty">
        <div>
          <h2 className="guide-title">Keranjang Anda masih kosong</h2>
          <p>Pilih batik di koleksi, lalu tentukan ukuran dan jumlahnya.</p>
        </div>
        <a href="/katalog" className="btn-primary-sogan btn-lg">Lihat Koleksi →</a>
      </section>
    );
  }

  function kirim(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(pesanPesanan(pesanan, data))}`, "_blank");
    setTerkirim(true);
  }

  return (
    <div className="cart-grid">
      <section aria-labelledby="judul-barang">
        <h2 id="judul-barang" className="guide-title">Batik Pilihan Anda</h2>
        <ul className="cart-list">
          {baris.map((b) => (
            <li key={`${b.id}-${b.ukuran}`} className="cart-item">
              <Image src={fotoUrl(b.foto_model || b.gambar)} alt="" width={96} height={96} />
              <div className="cart-info">
                <h3 className="product-title"><a href={`/detail/${b.id}`}>{b.nama_batik}</a></h3>
                <p className="product-meta">Ukuran {b.ukuran} • {rupiah(b.harga)} per pcs</p>
                <div className="cart-qty">
                  <input
                    form="checkout"
                    type="number"
                    className="form-control"
                    aria-label={`Jumlah ${b.nama_batik}, ukuran ${b.ukuran}`}
                    defaultValue={b.jumlah}
                    min={1}
                    max={Math.max(b.stok, 1)}
                    required
                    onChange={(e) => {
                      const n = e.target.valueAsNumber;
                      if (Number.isInteger(n) && n > 0) simpan(tambah(isi, { id: b.id, ukuran: b.ukuran, jumlah: n }, true));
                    }}
                  />
                  <button type="button" className="link-button" aria-label={`Hapus ${b.nama_batik}, ukuran ${b.ukuran}`} onClick={() => simpan(hapus(isi, b))}>Hapus</button>
                </div>
              </div>
              <strong className="product-price">{rupiah(b.harga * b.jumlah)}</strong>
            </li>
          ))}
        </ul>
        <a href="/katalog" className="link-button">Tambah batik lain</a>
      </section>

      <form id="checkout" className="checkout-card" onSubmit={kirim}>
        <h2 className="guide-title">Pengiriman dan Pembayaran</h2>
        <div className="form-group">
          <label htmlFor="nama">Nama Anda</label>
          <input type="text" id="nama" name="nama" className="form-control" autoComplete="name" required />
        </div>
        <div className="form-group">
          <label htmlFor="alamat">Alamat Pengiriman</label>
          <textarea id="alamat" name="alamat" className="form-control" rows={3} autoComplete="street-address" placeholder="Jalan, kecamatan, kota, kode pos" required></textarea>
        </div>
        {tarif.length > 0 && (
          <div className="form-group">
            <label htmlFor="wilayah">Wilayah Tujuan</label>
            <select id="wilayah" name="wilayah" className="form-control" value={wilayah} onChange={(e) => setWilayah(e.target.value)} required>
              <option value="" disabled>Pilih wilayah</option>
              {tarif.map((t) => <option key={t.wilayah} value={t.wilayah}>{t.wilayah} ({t.lama})</option>)}
            </select>
          </div>
        )}

        <fieldset className="pay-options">
          <legend>Cara Pembayaran</legend>
          {PEMBAYARAN.map(([nama, isi]) => (
            <label key={nama}>
              <input type="radio" name="bayar" value={nama} required />
              <span><strong>{nama}</strong>{isi}</span>
            </label>
          ))}
        </fieldset>

        <dl className="total-list">
          <div><dt>Subtotal, {jumlah} pcs</dt><dd>{rupiah(subtotal)}</dd></div>
          <div><dt>Estimasi ongkir</dt><dd>{wilayah ? rupiah(ongkir) : tarif.length ? "Pilih wilayah" : "Dipastikan di chat"}</dd></div>
          <div className="total-final"><dt>{wilayah ? "Estimasi total" : "Total sebelum ongkir"}</dt><dd>{rupiah(total)}</dd></div>
        </dl>

        {kurang.length > 0 && (
          <div className="alert-box" role="alert">
            {kurang.map((p) => (
              <p key={p.id}>
                {p.nama_batik}: {p.stok > 0 ? `stok tinggal ${p.stok} pcs. Kurangi jumlahnya.` : "sedang habis. Hapus dari keranjang untuk melanjutkan."}
              </p>
            ))}
          </div>
        )}

        <div className="stack-buttons">
          <button type="submit" className="btn-primary-sogan btn-lg" disabled={kurang.length > 0}>Pesan via WhatsApp →</button>
        </div>
        <p className="checkout-note">
          Belum bayar apa pun di tahap ini. Kode QRIS, nomor e-wallet, atau rekening kami kirim di chat setelah stok dan ongkos kirim pasti.
        </p>
        <div role="status">
          {terkirim && (
            <div className="alert-box alert-success cart-sent">
              WhatsApp terbuka di tab baru. Tekan kirim di sana agar pesanan sampai kepada kami.{" "}
              <button type="button" className="link-button" onClick={() => simpan([])}>Sudah terkirim, kosongkan keranjang</button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
