const LANGKAH = [
  ["Pilih Batik", "Saring koleksi menurut kategori, teknik, ukuran, dan harga. Stok tertera di setiap produk."],
  ["Masukkan ke Keranjang", "Tentukan ukuran dan jumlahnya. Anda bisa memesan beberapa batik sekaligus."],
  ["Isi Alamat dan Pembayaran", "Pilih QRIS, e-wallet, atau transfer bank. Total dan estimasi ongkir langsung terhitung."],
  ["Kirim ke WhatsApp", "Pesanan sudah tertulis rapi di chat. Bayar setelah kami pastikan stok dan ongkos kirimnya."],
];

export default function OrderSteps({ langkah = LANGKAH }) {
  return (
    <ol className="order-steps">
      {langkah.map(([judul, isi], i) => (
        <li key={judul}>
          <span className="order-num" aria-hidden="true">{i + 1}</span>
          <h3 className="pillar-title">{judul}</h3>
          <p className="pillar-desc">{isi}</p>
        </li>
      ))}
    </ol>
  );
}
