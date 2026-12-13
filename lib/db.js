import mysql from "mysql2/promise";
import { connection } from "next/server";

// Pengganti koneksi.php — database & akun sama dengan versi PHP.
const pool = (globalThis.__batikPool ??= mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_batik",
}));

export async function query(sql, params = []) {
  await connection(); // selalu baca data terbaru per request, bukan saat build
  const [rows] = await pool.query(sql, params);
  return rows;
}
