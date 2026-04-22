"use client";

import React, { useActionState, useState } from "react";
import Link from "next/link";
import { registerUser } from "@/lib/actions/userActions";
import { Eye, EyeClosed } from "lucide-react";

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(registerUser, null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState("");

  const hasUpperCase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[^A-Za-z0-9]/.test(password);
  const isLongEnough = password.length >= 8;

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-[400px] bg-white dark:bg-zinc-900 shadow-xl border border-zinc-200 dark:border-zinc-800 p-8 rounded-xl">
        <h1 className="text-2xl font-bold mb-6 text-center text-zinc-800 dark:text-zinc-100">
          Stwórz konto
        </h1>

        {state?.success && (
          <div className="bg-blue-50 border border-blue-400 text-blue-700 px-4 py-3 rounded mb-4 text-sm font-medium">
            {state.message}
          </div>
        )}

        {state?.error && (
          <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm font-medium">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div className="flex flex-col gap-1">
            <label
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400"
              htmlFor="email"
            >
              Email
            </label>
            <input
              className="p-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent text-zinc-800 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              type="email"
              id="email"
              name="email"
              placeholder="twoj@email.com"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400"
              htmlFor="password"
            >
              Hasło
            </label>
            <div className="relative">
              <input
                className="p-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent text-zinc-800 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-blue-500 transition-all w-full"
                type={passwordVisible ? "text" : "password"}
                id="password"
                name="password"
                placeholder="*********"
                required
                minLength={8}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setPasswordVisible(!passwordVisible)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-zinc-600 dark:text-zinc-400"
              >
                {passwordVisible ? <EyeClosed size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="mt-2 space-y-1 text-sm">
              <p className={isLongEnough ? "text-green-500" : "text-zinc-400"}>
                {isLongEnough ? "✓" : "○"} Minimum 8 znaków
              </p>
              <p className={hasUpperCase ? "text-green-500" : "text-zinc-400"}>
                {hasUpperCase ? "✓" : "○"} Przynajmniej jedna wielka litera
              </p>
              <p className={hasNumber ? "text-green-500" : "text-zinc-400"}>
                {hasNumber ? "✓" : "○"} Przynajmniej jedna cyfra
              </p>
              <p
                className={hasSpecialChar ? "text-green-500" : "text-zinc-400"}
              >
                {hasSpecialChar ? "✓" : "○"} Przynajmniej jeden znak specjalny
              </p>
            </div>
          </div>

          <button
            disabled={isPending || state?.success}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-blue-400"
            type="submit"
            onClick={() => {
              setPassword("");
            }}
          >
            {isPending ? "Tworzenie konta..." : "Zarejestruj się"}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center">
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
            Masz już konto?
          </p>
          <Link
            href="/user/login"
            className="text-blue-500 hover:underline text-sm font-medium"
          >
            Wróć do logowania
          </Link>
        </div>
      </div>
    </div>
  );
}
