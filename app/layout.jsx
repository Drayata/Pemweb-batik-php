import "../assets/css/style.css";

export const metadata = {
  title: "Pesona Batik Pekalongan — Atelier Pekalongan",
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
