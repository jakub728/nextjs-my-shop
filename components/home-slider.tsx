"use client";

import useEmblaCarousel from "embla-carousel-react";
import { type Product } from "@/types/type";
import Autoplay from "embla-carousel-autoplay";

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Produkt 1",
    category: "Kategoria 1",
    price: "199 zł",
    description: "Opis produktu 1",
    imageUrl: "/images/product1.jpg",
  },
  {
    id: 2,
    name: "Produkt 2",
    category: "Kategoria 2",
    price: "299 zł",
    description: "Opis produktu 2",
    imageUrl: "/images/product2.jpg",
  },
  {
    id: 3,
    name: "Produkt 3",
    category: "Kategoria 3",
    price: "399 zł",
    description: "Opis produktu 3",
    imageUrl: "/images/product3.jpg",
  },
  {
    id: 4,
    name: "Produkt 4",
    category: "Kategoria 4",
    price: "499 zł",
    description: "Opis produktu 4",
    imageUrl: "/images/product4.jpg",
  },
  {
    id: 5,
    name: "Produkt 5",
    category: "Kategoria 5",
    price: "599 zł",
    description: "Opis produktu 5",
    imageUrl: "/images/product5.jpg",
  },
  {
    id: 6,
    name: "Produkt 6",
    category: "Kategoria 2",
    price: "299 zł",
    description: "Opis produktu 2",
    imageUrl: "/images/product2.jpg",
  },
  {
    id: 7,
    name: "Produkt 7",
    category: "Kategoria 3",
    price: "399 zł",
    description: "Opis produktu 3",
    imageUrl: "/images/product3.jpg",
  },
  {
    id: 8,
    name: "Produkt 8",
    category: "Kategoria 4",
    price: "499 zł",
    description: "Opis produktu 4",
    imageUrl: "/images/product4.jpg",
  },
  {
    id: 9,
    name: "Produkt 9",
    category: "Kategoria 5",
    price: "599 zł",
    description: "Opis produktu 5",
    imageUrl: "/images/product5.jpg",
  },
];

export default function ProductSlider() {
  const autoplayOptions = {
    delay: 3000,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
  };

  const [emblaRef] = useEmblaCarousel({ align: "start", loop: true }, [
    Autoplay(autoplayOptions),
  ]);

  return (
    <div className="w-full bg-background py-10">
      <div className="max-w-[1600px] mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6 text-center">Nowości</h2>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4">
            {MOCK_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="flex-[0_0_85%] sm:flex-[0_0_45%] md:flex-[0_0_30%] lg:flex-[0_0_22%] min-w-0 gap-10"
              >
                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                  <div className="aspect-square bg-slate-100 rounded-lg mb-4" />
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-blue-600 font-bold mt-2">
                    {product.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
