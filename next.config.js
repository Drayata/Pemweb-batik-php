/** @type {import('next').NextConfig} */
export default {
  serverExternalPackages: ["mysql2"],
  // Foto diperkecil otomatis. TTL pendek karena admin bisa mengunggah ulang dengan nama file sama.
  images: { localPatterns: [{ pathname: "/assets/img/**", search: "" }], minimumCacheTTL: 60 },
  // Satu form produk bisa memuat tiga foto, jauh di atas batas default 1MB.
  experimental: { serverActions: { bodySizeLimit: "20mb" } },
};
