import React from "react";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="relative container max-w-[1400px] mx-auto h-full bg-background text-foreground">
      {children}
    </section>
  );
}
