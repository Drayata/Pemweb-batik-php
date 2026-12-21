import Image from "next/image";
import { fotoUrl, rupiah } from "../lib/seo.js";
import { daftarUkuran } from "../lib/teks.js";

export default function ProductCard({ data }) {
  const ajakan = data.stok > 0 ? "Lihat & Pesan" : "Lihat Detail";
  return (
    <article
      className="product-card"
      data-nama={data.nama_batik}
      data-motif={data.jenis_motif}
      data-kategori={data.kategori}
      data-teknik={data.teknik}
      data-ukuran={daftarUkuran(data.ukuran).join("|")}
      data-harga={data.harga}
    >
      <div className="product-img-wrap">
        <span className="badge-kategori">{data.kategori}</span>
        <span className={data.stok > 0 ? "badge-stok" : "badge-stok habis"}>
          {data.stok > 5 ? "Tersedia" : data.stok > 0 ? `Sisa ${data.stok}` : "Habis"}
        </span>
        <Image src={fotoUrl(data.foto_model || data.gambar)} alt={`${data.nama_batik}, motif ${data.jenis_motif}`} fill sizes="(max-width: 767px) 100vw, 450px" />
      </div>

      <div className="product-body">
        <span className="product-motif">{data.teknik && `Batik ${data.teknik} • `}Motif {data.jenis_motif}</span>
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
