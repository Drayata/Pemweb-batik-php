"use client";
// Elemen kecil yang butuh onClick/onInput (dulu atribut onclick di PHP).
import { useState } from "react";
import { toggleModal, openConsultWithMotif, filterCatalog } from "../lib/script.js";
import { DAFTAR, TEKNIK, barisSah } from "../lib/teks.js";

export function CraftButton({ children, ...props }) {
  return (
    <button type="button" {...props} onClick={() => toggleModal("craft-modal", true)}>
      {children}
    </button>
  );
}

export function ConsultButton({ motif, catatan, children, ...props }) {
  return (
    <button type="button" {...props} onClick={() => openConsultWithMotif(motif, catatan)}>
      {children}
    </button>
  );
}

export function CatalogControls({ ukuran }) {
  return (
    <div className="catalog-controls">
      <input
        type="text"
        id="searchInput"
        className="input-search"
        placeholder="Cari nama batik atau motif..."
        onInput={filterCatalog}
        aria-label="Cari nama batik atau motif"
      />
      <select id="categoryFilter" className="select-filter" onChange={filterCatalog} aria-label="Filter Kategori Batik">
        <option value="">Semua Kategori</option>
        <option value="Kemeja Pria">Kemeja Pria</option>
        <option value="Blouse Wanita">Blouse Wanita</option>
        <option value="Kain Batik">Kain Batik</option>
        <option value="Sarimbit">Sarimbit</option>
      </select>
      <select id="techniqueFilter" className="select-filter" onChange={filterCatalog} aria-label="Filter Teknik Batik">
        <option value="">Semua Teknik</option>
        {TEKNIK.map((t) => <option key={t} value={t}>Batik {t}</option>)}
      </select>
      <select id="sizeFilter" className="select-filter" onChange={filterCatalog} aria-label="Filter Ukuran">
        <option value="">Semua Ukuran</option>
        {ukuran.map((u) => <option key={u}>{u}</option>)}
      </select>
      <select id="priceFilter" className="select-filter" onChange={filterCatalog} aria-label="Filter Harga">
        <option value="">Semua Harga</option>
        <option value="0-199999">Di bawah Rp 200.000</option>
        <option value="200000-300000">Rp 200.000 – 300.000</option>
        <option value="300001-">Di atas Rp 300.000</option>
      </select>
    </div>
  );
}

export function QuoteForm({ whatsapp }) {
  const [terkirim, setTerkirim] = useState(false);

  function kirim(e) {
    e.preventDefault();
    const { nama, instansi, keperluan, jumlah, tanggal, catatan } = Object.fromEntries(new FormData(e.currentTarget));
    const pesan = [
      "Halo Pesona Batik Pekalongan, saya ingin meminta penawaran:",
      `- Nama: ${nama}`,
      `- Instansi: ${instansi || "-"}`,
      `- Keperluan: ${keperluan}`,
      `- Perkiraan jumlah: ${jumlah} pcs`,
      `- Dibutuhkan tanggal: ${tanggal ? tanggal.split("-").reverse().join("/") : "-"}`,
      `- Catatan: ${catatan || "-"}`,
    ].join("\n");
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(pesan)}`, "_blank");
    setTerkirim(true);
  }

  return (
    <form onSubmit={kirim}>
      <div className="form-pair">
        <div className="form-group">
          <label htmlFor="q-nama">Nama Anda</label>
          <input type="text" id="q-nama" name="nama" className="form-control" autoComplete="name" required />
        </div>
        <div className="form-group">
          <label htmlFor="q-instansi">Instansi (Opsional)</label>
          <input type="text" id="q-instansi" name="instansi" className="form-control" autoComplete="organization" />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="q-keperluan">Keperluan</label>
        <select id="q-keperluan" name="keperluan" className="form-control">
          <option>Seragam kantor atau instansi</option>
          <option>Seragam sekolah atau komunitas</option>
          <option>Seragam keluarga atau acara</option>
          <option>Grosir atau reseller</option>
        </select>
      </div>
      <div className="form-pair">
        <div className="form-group">
          <label htmlFor="q-jumlah">Perkiraan Jumlah (pcs)</label>
          <input type="number" id="q-jumlah" name="jumlah" className="form-control" min={1} required />
        </div>
        <div className="form-group">
          <label htmlFor="q-tanggal">Dibutuhkan Tanggal (Opsional)</label>
          <input type="date" id="q-tanggal" name="tanggal" className="form-control" />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="q-catatan">Catatan (Opsional)</label>
        <textarea id="q-catatan" name="catatan" className="form-control" rows={3} placeholder="Motif, warna, bahan, atau anggaran per potong"></textarea>
      </div>
      <div className="stack-buttons">
        <button type="submit" className="btn-primary-sogan btn-lg">Minta Penawaran →</button>
      </div>
      <p role="status" className="checkout-note">
        {terkirim && "WhatsApp terbuka di tab baru. Tekan kirim di sana agar permintaan Anda sampai kepada kami."}
      </p>
    </form>
  );
}

// Diperiksa di browser juga, supaya isian admin tidak hilang karena ditolak server.
export function ListTextarea({ nama, label, format, defaultValue }) {
  const pesan = `Tulis satu entri per baris dengan format: ${format}`;
  return (
    <div className="form-group">
      <label htmlFor={nama}>{label}</label>
      <textarea
        id={nama}
        name={nama}
        className="form-control"
        rows={4}
        maxLength={1000}
        placeholder={format}
        aria-describedby={`${nama}-format`}
        defaultValue={defaultValue}
        onChange={(e) => e.target.setCustomValidity(barisSah(e.target.value, ...DAFTAR[nama]) ? "" : pesan)}
      ></textarea>
      <small id={`${nama}-format`}>Format: {format}</small>
    </div>
  );
}

// Pengganti <a href="delete.php?id=.." onclick="return confirm(..)">: hapus lewat POST, bukan link GET.
export function DeleteButton({ action }) {
  return (
    <form
      action={action}
      style={{ display: "inline" }}
      onSubmit={(e) => {
        if (!confirm("Yakin ingin menghapus data batik ini?")) e.preventDefault();
      }}
    >
      {/* gaya tombol disamakan dengan link <a class="action-link"> versi PHP */}
      <button type="submit" className="action-link delete" style={{ background: "none", fontFamily: "inherit", lineHeight: "inherit", cursor: "pointer" }}>
        Delete
      </button>
    </form>
  );
}
