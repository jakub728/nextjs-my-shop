"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeClosed } from "lucide-react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [eyeVisible, setEyeVisible] = useState(true);
  const [passwordVisible, setPasswordVisible] = useState("password");

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });

    if (res.ok) {
      router.refresh();
      window.location.href = "/admin_dashboard/orders";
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
        <h1 className="text-xl font-bold text-center">Admin Panel</h1>

        <input
          type="text"
          placeholder="Login"
          className="block w-full p-2 border my-2 rounded"
          onChange={(e) => setUsername(e.target.value)}
        />
        <div className="relative">
          <input
            type={passwordVisible}
            placeholder="Hasło"
            className="block w-full p-2 border rounded"
            onChange={(e) => setPassword(e.target.value)}
          />
          {eyeVisible ? (
            <Eye
              className="absolute bottom-2 right-2"
              onClick={() => {
                setPasswordVisible(
                  passwordVisible === "password" ? "text" : "password",
                );
                setEyeVisible(!eyeVisible);
              }}
            />
          ) : (
            <EyeClosed
              className="absolute bottom-2 right-2"
              onClick={() => {
                setPasswordVisible(
                  passwordVisible === "password" ? "text" : "password",
                );
                setEyeVisible(!eyeVisible);
              }}
            />
          )}
        </div>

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
