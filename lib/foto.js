import fs from "node:fs/promises";
import path from "node:path";

export const IMG_DIR = path.join(process.cwd(), "assets/img");

// Foto toko bersifat opsional: null sampai pemilik mengunggahnya di /admin/pengaturan.
export const fotoToko = (nama) =>
  fs.access(path.join(IMG_DIR, nama)).then(() => nama, () => null);
