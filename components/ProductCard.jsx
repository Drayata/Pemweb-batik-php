import Image from "next/image";
import { fotoUrl, rupiah } from "../lib/seo.js";

export default function ProductCard({ data }) {
  const ajakan = data.stok > 0 ? "Lihat & Pesan" : "Lihat Detail";
  return (
    <article
      className="product-card"
      data-nama={data.nama_batik}
      data-motif={data.jenis_motif}
      data-kategori={data.kategori}
    >
      <div className="product-img-wrap">
        <span className="badge-kategori">{data.kategori}</span>
        <Image src={fotoUrl(data.gambar)} alt={`${data.nama_batik}, motif ${data.jenis_motif}`} fill sizes="(max-width: 767px) 100vw, 450px" />
      </div>

      <div className="product-body">
        <span className="product-motif">Motif {data.jenis_motif}</span>
        <h3 className="product-title">
          <a href={`/detail/${data.id}`}>{data.nama_batik}</a>
        </h3>
        <p className="product-meta">
          Bahan: <strong>{data.bahan}</strong> • Ukuran: <strong>{data.ukuran}</strong> • Stok: <strong>{data.stok > 0 ? `${data.stok} pcs` : "habis"}</strong>
        </p>

        <div className="product-footer">
          <span className="product-price">{rupiah(data.harga)}</span>
          <a href={`/detail/${data.id}`} className="btn-primary-sogan" aria-label={`${ajakan}: ${data.nama_batik}`}>
            {ajakan} →
          </a>
        </div>
      </div>
    </article>
  );
}
