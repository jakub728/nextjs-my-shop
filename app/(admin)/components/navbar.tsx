import Link from "next/link";
import LogoutButton from "./logoutButton";

export default function AdminNavbar() {
  return (
    <nav className="flex w-full justify-center gap-5 p-2 bg-white text-black border-b">
      <Link href="/admin_dashboard/products">Produkty</Link>
      <Link href="/admin_dashboard/orders">Zamówienia</Link>
      <Link href="/admin_dashboard/p_layout">Układ strony</Link>
      <Link href="/admin_dashboard/">Statystki</Link>
      <LogoutButton />
    </nav>
  );
}
