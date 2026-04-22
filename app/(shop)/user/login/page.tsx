"use client";

import { useActionState, use, useState } from "react";
import Link from "next/link";
import { loginUser } from "@/lib/actions/userActions";
import { Eye, EyeClosed } from "lucide-react";

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ verified?: string }>;
}) {
  const resolvedSearchParams = use(searchParams);
  const [state, formAction, isPending] = useActionState(loginUser, null);
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-[400px] bg-white dark:bg-zinc-900 shadow-xl border border-zinc-200 dark:border-zinc-800 p-8 rounded-xl">
        <h1 className="text-2xl font-bold mb-6 text-center text-zinc-800 dark:text-zinc-100">
          Zaloguj się
        </h1>

        {resolvedSearchParams.verified === "true" && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 text-sm font-medium">
            Konto aktywne! Możesz się teraz zalogować.
          </div>
        )}

        {state?.error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm font-medium">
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
              />
              <button
                type="button"
                onClick={() => setPasswordVisible(!passwordVisible)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-zinc-600 dark:text-zinc-400"
              >
                {passwordVisible ? <EyeClosed size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            disabled={isPending}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-blue-400"
            type="submit"
          >
            {isPending ? "Logowanie..." : "Zaloguj się"}
          </button>
        </form>

        <div className="mt-6 mb-2 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center">
          <Link
            href="/user/register"
            className="text-blue-500 hover:underline text-sm font-medium"
          >
            Stwórz darmowe konto
          </Link>
        </div>
        <div className="dark:border-zinc-800 text-center">
          <Link
            href="/user/forgot-password"
            className="text-blue-300 hover:underline text-sm font-medium"
          >
            Nie pamiętasz hasła?
          </Link>
        </div>
      </div>
    </div>
  );
}
