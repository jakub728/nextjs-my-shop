"use client";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { MOCK_PRODUCTS } from "@/types/mock";
import Link from "next/link";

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
            {MOCK_PRODUCTS.slice(0, 7).map((product) => (
              <div
                key={product.id}
                className="flex-[0_0_85%] sm:flex-[0_0_45%] md:flex-[0_0_30%] lg:flex-[0_0_22%] min-w-0"
              >
                <Link href={`/products/${product.id}`} className="contents">
                  <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                    <Image
                      src={product.imageUrl[0]}
                      alt={product.name}
                      width={200}
                      height={200}
                      className="aspect-square bg-slate-100 rounded-lg mb-4"
                      unoptimized
                    />
                    <h3 className="font-semibold text-center">
                      {product.name}
                    </h3>
                    <p className="text-blue-600 font-bold mt-2 text-center">
                      {product.price}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
