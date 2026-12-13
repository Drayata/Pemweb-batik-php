"use client";
// Elemen kecil yang butuh onClick/onInput (dulu atribut onclick di PHP).
import {
  toggleModal,
  openConsultWithMotif,
  filterCatalog,
  updateTotalHarga,
  checkoutWhatsApp,
} from "../lib/script.js";

export function CraftButton({ children, ...props }) {
  return (
    <button type="button" {...props} onClick={() => toggleModal("craft-modal", true)}>
      {children}
    </button>
  );
}

export function ConsultButton({ motif, children, ...props }) {
  return (
    <button type="button" {...props} onClick={() => openConsultWithMotif(motif)}>
      {children}
    </button>
  );
}

export function CatalogControls() {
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
    </div>
  );
}

export function CheckoutForm({ data }) {
  return (
    <form onSubmit={checkoutWhatsApp}>
      <input type="hidden" id="namaBatik" defaultValue={data.nama_batik} />
      <input type="hidden" id="hargaSatuan" defaultValue={data.harga} />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div className="form-group">
          <label htmlFor="ukuran">Pilih Ukuran</label>
          <input type="text" id="ukuran" name="ukuran" className="form-control" defaultValue={data.ukuran} required />
        </div>

        <div className="form-group">
          <label htmlFor="jumlah">Jumlah (pcs)</label>
          <input
            type="number"
            id="jumlah"
            name="jumlah"
            className="form-control"
            defaultValue={1}
            min={1}
            max={data.stok}
            onInput={updateTotalHarga}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="nama_pembeli">Nama Pembeli</label>
        <input type="text" id="nama_pembeli" name="nama_pembeli" className="form-control" placeholder="Masukkan nama lengkap Anda" required />
      </div>

      <div className="form-group">
        <label htmlFor="alamat">Alamat Pengiriman Lengkap</label>
        <textarea
          id="alamat"
          name="alamat"
          className="form-control"
          rows={2}
          placeholder="Jl. Nusantara No. 10, Kecamatan, Kota, Kode Pos"
          required
        ></textarea>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.9rem 1rem", background: "var(--sandstone-card)", marginBottom: "1rem" }}>
        <span style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em" }}>Estimasi Total Harga:</span>
        <strong id="totalHargaDisplay" style={{ fontSize: "1.25rem", color: "var(--sogan-brown)" }}>
          Rp {Number(data.harga).toLocaleString("id-ID")}
        </strong>
      </div>

      <button type="submit" className="btn-primary-sogan" style={{ width: "100%", padding: "1rem" }}>
        Pesan Sekarang via WhatsApp →
      </button>
    </form>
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
