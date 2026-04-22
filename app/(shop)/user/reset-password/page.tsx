"use client";
import { useActionState, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { updatePassword } from "@/lib/actions/userActions";
import Link from "next/link";
import { Eye, EyeClosed } from "lucide-react";

export default function UpdatePasswordPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [state, formAction, isPending] = useActionState(updatePassword, null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const hasUpperCase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[^A-Za-z0-9]/.test(password);
  const isLongEnough = password.length >= 8;

  if (!token) {
    return (
      <div className="text-center p-10">
        <p className="text-red-500">Brak prawidłowego tokena resetującego.</p>
        <Link href="/user/login" className="text-blue-500 underline">
          Wróć do logowania
        </Link>
      </div>
    );
  }

  useEffect(() => {
    if (state?.success) {
      setTimeout(() => {
        window.location.reload();
      }, 3000);
    }
  }, [state]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-[400px] bg-white dark:bg-zinc-900 shadow-xl p-8 rounded-xl border border-zinc-200 dark:border-zinc-800">
        <h1 className="text-2xl font-bold mb-6 text-center">Nowe hasło</h1>

        <form action={formAction} className="space-y-4">
          <input type="hidden" name="token" value={token} />

          <div className="relative flex flex-col gap-1">
            <label className="text-sm font-medium">Wpisz nowe hasło</label>
            <input
              type={passwordVisible ? "text" : "password"}
              name="newPassword"
              placeholder="*********"
              minLength={8}
              required
              className="p-2 rounded-md border dark:border-zinc-700 bg-transparent"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setPasswordVisible(!passwordVisible)}
              className="absolute right-4 top-11 transform -translate-y-1/2 text-zinc-600 dark:text-zinc-400"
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
            <p className={hasSpecialChar ? "text-green-500" : "text-zinc-400"}>
              {hasSpecialChar ? "✓" : "○"} Przynajmniej jeden znak specjalny
            </p>
          </div>
          <div className="relative flex flex-col gap-1">
            <label className="text-sm font-medium">Powtórz nowe hasło</label>
            <input
              type={confirmPasswordVisible ? "text" : "password"}
              name="confirmPassword"
              placeholder="*********"
              minLength={8}
              required
              className="p-2 rounded-md border dark:border-zinc-700 bg-transparent"
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
              className="absolute right-4 top-11 transform -translate-y-1/2 text-zinc-600 dark:text-zinc-400"
            >
              {confirmPasswordVisible ? (
                <EyeClosed size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
          {confirmPassword && (
            <div className="mt-2 text-sm">
              <p
                className={
                  confirmPassword === password
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {confirmPassword === password
                  ? "✓ Hasła są zgodne"
                  : "Hasła nie są zgodne"}
              </p>
            </div>
          )}

          {state?.error && (
            <p className="text-red-500 text-xs text-center">{state.error}</p>
          )}
          {state?.success && (
            <div className="space-y-2">
              <p className="text-green-500 text-xs text-center">
                {state.success}
              </p>
              <Link
                href="/user/login"
                className="block text-center bg-zinc-800 text-white p-2 rounded-md text-sm"
              >
                Zaloguj się
              </Link>
            </div>
          )}

          {!state?.success && (
            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-md disabled:bg-blue-400 transition-all"
            >
              {isPending ? "Zapisywanie..." : "Zaktualizuj hasło"}
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
