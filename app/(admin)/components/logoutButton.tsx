"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    const res = await fetch("/api/admin/login", {
      method: "GET",
    });
    if (res.ok) {
      router.refresh();
      router.push("/admin_dashboard/login");
    }
  };

  return (
    <button
      className="text-red-500 absolute top-2 right-2 hover:text-black hover:text-bold hover:underline transition"
      onClick={handleLogout}
    >
      Wyloguj
    </button>
  );
}
