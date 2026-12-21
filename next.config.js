/** @type {import('next').NextConfig} */
export default {
  serverExternalPackages: ["mysql2"],
  // Foto diperkecil otomatis. TTL pendek karena admin bisa mengunggah ulang dengan nama file sama.
  images: { localPatterns: [{ pathname: "/assets/img/**", search: "" }], minimumCacheTTL: 60 },
  // Foto produk & hero bisa lebih dari batas default 1MB.
  experimental: { serverActions: { bodySizeLimit: "10mb" } },
};
