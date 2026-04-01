import React from "react";
import Link from "next/link";

export default function ProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="mx-auto px-4 py-8">
      <header className="border-b mb-8">
        <h1 className="text-2xl font-bold mb-4 text-center">Twoje Konto</h1>
        <nav className="flex gap-6 justify-evenly">
          <Link
            href="/profile/orders"
            className="pb-3 text-sm font-medium hover:text-blue-600 transition-colors border-b-2 border-transparent hover:border-blue-600"
          >
            Zamówienia
          </Link>
          <Link
            href="/profile/settings"
            className="pb-3 text-sm font-medium hover:text-blue-600 transition-colors border-b-2 border-transparent hover:border-blue-600"
          >
            Dane użytkownika
          </Link>
        </nav>
      </header>
      {children}
    </section>
  );
}
