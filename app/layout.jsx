import "../assets/css/style.css";
import { NAMA, SITE_URL, fotoOg } from "../lib/seo.js";

export const metadata = {
  ...(SITE_URL && { metadataBase: new URL(SITE_URL) }),
  title: "Jual Batik Pekalongan Tulis & Cap — Pesona Batik Pekalongan",
  description:
    "Beli kemeja, blouse, dan kain batik Pekalongan motif Jlamprang, Tujuh Rupa, dan Buketan. Harga dan stok tertera, pesan langsung lewat WhatsApp.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: NAMA,
    images: [{ url: fotoOg("hero.jpg"), alt: "Kain batik Pekalongan pada gawangan kayu jati" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        {/* @import Google Fonts di style.css dibuang oleh bundler CSS Next, jadi dimuat di sini. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Source+Sans+3:ital,wght@0,400;0,500;0,600;1,400&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
