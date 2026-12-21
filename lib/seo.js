export const NAMA = "Pesona Batik Pekalongan";

// Domain publik dari .env.local. Kosong => URL tetap relatif, bukan menunjuk ke localhost.
export const SITE_URL = (process.env.SITE_URL || "").replace(/\/+$/, "");

export const fotoUrl = (nama) => `/assets/img/${encodeURIComponent(nama || "default.jpg")}`;

// Versi 1200px untuk pratinjau tautan. WhatsApp mengabaikan gambar yang terlalu besar.
export const fotoOg = (nama) => `/_next/image?url=${encodeURIComponent(fotoUrl(nama))}&w=1200&q=75`;

export const rupiah = (angka) => `Rp ${Number(angka).toLocaleString("id-ID")}`;

// Potong di batas kata agar cuplikan di hasil pencarian tidak terputus di tengah kata.
export function ringkas(teks, maks = 155) {
  const t = String(teks ?? "").replace(/\s+/g, " ").trim();
  if (t.length <= maks) return t;
  return t.slice(0, maks).replace(/\s+\S*$/, "") + "…";
}

// "<" di-escape supaya deskripsi produk tidak bisa menutup tag <script>.
export const jsonLdAman = (data) =>
  JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");

export function skemaToko(toko) {
  return {
    "@type": "ClothingStore",
    "@id": `${SITE_URL}/#toko`,
    name: NAMA,
    alternateName: "Atelier Pekalongan",
    url: `${SITE_URL}/`,
    image: SITE_URL + fotoUrl("hero.jpg"),
    telephone: `+${toko.whatsapp}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: toko.alamat,
      addressLocality: "Pekalongan",
      addressRegion: "Jawa Tengah",
      addressCountry: "ID",
    },
    ...(toko.email && { email: toko.email }),
    ...(toko.instagram && { sameAs: [`https://www.instagram.com/${toko.instagram}`] }),
  };
}

export function skemaProduk(p) {
  const url = `${SITE_URL}/detail/${p.id}`;
  return {
    "@type": "Product",
    name: p.nama_batik,
    description: p.deskripsi,
    image: SITE_URL + fotoUrl(p.gambar),
    category: p.kategori,
    material: p.bahan,
    pattern: p.jenis_motif,
    size: p.ukuran,
    brand: { "@type": "Brand", name: NAMA },
    offers: {
      "@type": "Offer",
      url,
      price: p.harga,
      priceCurrency: "IDR",
      availability: `https://schema.org/${p.stok > 0 ? "InStock" : "OutOfStock"}`,
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${SITE_URL}/#toko` },
    },
  };
}

// jejak: [["Beranda", "/"], ["Katalog", "/katalog"], ...]
export const skemaJejak = (jejak) => ({
  "@type": "BreadcrumbList",
  itemListElement: jejak.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: SITE_URL + path,
  })),
});
