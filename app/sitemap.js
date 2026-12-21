import { query } from "../lib/db.js";
import { SITE_URL } from "../lib/seo.js";

export default async function sitemap() {
  const produk = await query("SELECT id FROM produk ORDER BY id DESC");
  return ["/", "/katalog", "/seragam", "/tentang", "/panduan", "/kontak", ...produk.map((p) => `/detail/${p.id}`)].map((path) => ({
    url: SITE_URL + path,
  }));
}
