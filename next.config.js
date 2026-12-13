/** @type {import('next').NextConfig} */
export default {
  serverExternalPackages: ["mysql2"],
  // Foto produk & hero bisa lebih dari batas default 1MB.
  experimental: { serverActions: { bodySizeLimit: "10mb" } },
};
