import fs from "node:fs/promises";
import path from "node:path";

// Menyajikan assets/img/* saat runtime, jadi foto hasil upload langsung tampil.
// File tidak ada => default.jpg (pengganti onerror="this.src='assets/img/default.jpg'").
const TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};
const IMG_DIR = path.join(process.cwd(), "assets/img");

export async function GET(request, { params }) {
  const file = path.basename((await params).name);
  const type = TYPES[path.extname(file).toLowerCase()];
  try {
    if (!type) throw new Error("bukan gambar");
    return new Response(await fs.readFile(path.join(IMG_DIR, file)), {
      headers: { "Content-Type": type },
    });
  } catch {
    return new Response(await fs.readFile(path.join(IMG_DIR, "default.jpg")), {
      headers: { "Content-Type": "image/jpeg" },
    });
  }
}
