"use client";
import { useState } from "react";
import { redirect, useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });

    if (res.ok) {
      router.push("/admin_dashboard");
      router.refresh();
      redirect("/admin_dashboard/orders");
    } else {
      alert("Nieprawidłowe dane logowania");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="p-8 border rounded-lg shadow-md space-y-4"
      >
        <h1 className="text-xl font-bold">Admin Panel</h1>
        <input
          type="text"
          placeholder="Login"
          className="block w-full p-2 border"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Hasło"
          className="block w-full p-2 border"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Zaloguj
        </button>
      </form>
    </div>
  );
}
