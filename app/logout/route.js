import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Pengganti logout.php: hapus sesi lalu kembali ke halaman login.
export async function GET() {
  (await cookies()).delete("session");
  redirect("/login");
}
