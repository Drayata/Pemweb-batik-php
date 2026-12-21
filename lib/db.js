import mysql from "mysql2/promise";
import { connection } from "next/server";

// Pengganti koneksi.php — database & akun sama dengan versi PHP.
const pool = (globalThis.__batikPool ??= mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "db_batik",
}));

export async function query(sql, params = []) {
  await connection(); // selalu baca data terbaru per request, bukan saat build
  const [rows] = await pool.query(sql, params);
  return rows;
}
