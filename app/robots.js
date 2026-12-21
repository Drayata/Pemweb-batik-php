import { connection } from "next/server";
import { SITE_URL } from "../lib/seo.js";

export default async function robots() {
  await connection(); // baca SITE_URL saat server berjalan, bukan saat build
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/logout"] },
    ...(SITE_URL && { sitemap: `${SITE_URL}/sitemap.xml` }),
  };
}
