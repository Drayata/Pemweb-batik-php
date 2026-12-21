// 0896-5287-0706 / +62 896 5287 0706 => 6289652870706 (format wa.me). Tidak valid => null.
export function normalWa(input) {
  const nomor = String(input ?? "").replace(/\D/g, "").replace(/^0/, "62");
  return /^62\d{8,13}$/.test(nomor) ? nomor : null;
}

// 6289652870706 => +62 896-5287-0706
export const formatWa = (nomor) => nomor.replace(/^62(\d{3})(\d{4})(\d+)$/, "+62 $1-$2-$3");
