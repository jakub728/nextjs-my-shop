import Link from "next/link";
import { auth } from "@/auth";
import { ShoppingBasket, User, Home, LogIn } from "lucide-react";

export default async function Navbar() {
  const session = await auth();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-zinc-950/80">
      <div className="max-w-[1600px] mx-auto px-2">
        <div className="mx-auto flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 transition-colors hover:text-black dark:text-gray-300 dark:hover:text-white"
          >
            <Home size={18} />
            <span className="hidden sm:inline">Strona Główna</span>
          </Link>

          <div className="flex items-center gap-6">
            {session ? (
              <>
                <Link
                  href="/cart"
                  className="relative p-2 text-gray-600 transition-all hover:bg-gray-100 rounded-full dark:text-gray-400 dark:hover:bg-zinc-800"
                >
                  <ShoppingBasket size={22} />
                  <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">
                    0
                  </span>
                </Link>

                <Link
                  href="/profile"
                  className="flex items-center gap-2 rounded-lg hover:border hover:border-gray-200 bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-700 transition-all 
                border-none bg-white text-black 
                dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700"
                >
                  <div className="h-6 w-6 overflow-hidden rounded-full bg-gray-200 dark:bg-zinc-700">
                    <User size={24} className="p-1 text-gray-500" />
                  </div>
                  <span className="max-w-[100px] truncate">
                    {session.user?.name || "Profil"}
                  </span>
                </Link>
              </>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-full bg-black px-5 py-2 text-sm font-medium text-white transition-all hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
              >
                <LogIn size={18} />
                Zaloguj się
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
