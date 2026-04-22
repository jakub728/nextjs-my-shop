"use client";
import { useActionState } from "react";
import { resetPassword } from "@/lib/actions/userActions";
import Link from "next/link";

export default function ResetPassword() {
  const [state, formAction, isPending] = useActionState(resetPassword, null);


  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-[400px] bg-white dark:bg-zinc-900 shadow-xl border border-zinc-200 dark:border-zinc-800 p-8 rounded-xl">
        <h1 className="text-2xl font-bold mb-6 text-center text-zinc-800 dark:text-zinc-100">
          Resetuj hasło
        </h1>
        <form action={formAction} className="space-y-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Email
            </label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="twoj@email.com"
              required
              className="p-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent text-zinc-800 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
              Powtórz email
            </label>
            <input
              type="email"
              id="confirmEmail"
              name="confirmEmail"
              placeholder="twoj@email.com"
              required
              className="p-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-transparent text-zinc-800 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
          {state?.error && (
            <p className="text-red-500 text-xs text-center">{state.error}</p>
          )}
          {state?.success && (
            <p className="text-green-500 text-xs text-center">
              {state.success}
            </p>
          )}
          <button
            type="submit"
            disabled={isPending}
            className="w-full mb-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-blue-400"
          >
            {isPending ? "Wysyłanie..." : "Resetuj hasło"}
          </button>
        </form>
        <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center">
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-2">
            Przypomniałeś sobie?
          </p>
          <button className="text-sm block mx-auto text-blue-500 hover:underline">
            <Link href="/user/login">Wróć do logowania</Link>
          </button>
        </div>
      </div>
    </div>
  );
}
