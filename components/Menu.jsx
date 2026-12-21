import MenuClient from "./MenuClient.jsx";
import { getToko } from "../lib/toko.js";
import { formatWa } from "../lib/wa.js";

export default async function Menu() {
  const { whatsapp, alamat } = await getToko();
  return <MenuClient whatsapp={whatsapp} whatsappTampil={formatWa(whatsapp)} alamat={alamat} />;
}
