import Link from "next/link";

export default function AdminNavbar() {
  return (
    <div className="flex w-full justify-center gap-5 p-2 bg-white text-black border-b">
      <Link href="/admin_dashboard/products">Produkty</Link>
      <Link href="/admin_dashboard/orders">Zamówienia</Link>
      <Link href="/admin_dashboard/users">Użytkownicy</Link>
      <Link href="/admin_dashboard/">Statystki</Link>
      <button className="text-red-500">Wyloguj</button>
    </div>
  );
}
