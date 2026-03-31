import React from 'react'
import ProductsFilter from './_components/filter';
import ProductSort from './_components/sort';

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <section className="relative container max-w-[1400px] mx-auto h-full bg-background text-foreground">
      <ProductsFilter />
      <ProductSort />
        {children}
      </section>

  );
}


