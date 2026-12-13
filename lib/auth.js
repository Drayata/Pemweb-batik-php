import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decode } from "./session.js";

export async function getUser() {
  return decode((await cookies()).get("session")?.value);
}

// Sama dengan: if(!isset($_SESSION['username'])) header("Location: login.php");
export async function requireAdmin() {
  const user = await getUser();
  if (!user) redirect("/login");
  return user;
}
