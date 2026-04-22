"use client";
import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SliderProps {
  images: string[];
  alt: string;
}

export default function ImageSlider({ images, alt }: SliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const slides = Array.isArray(images) ? images : [images];

  return (
    <div className="group/slider relative h-[500px] w-full overflow-hidden">
      <div
        className="h-full w-full cursor-grab active:cursor-grabbing"
        ref={emblaRef}
      >
        <div className="flex h-full w-full">
          {slides.map((url, index) => (
            <div
              key={index}
              className="relative h-full w-full flex-[0_0_100%] min-w-0"
            >
              <Image
                src={url}
                alt={alt}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
      {slides.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.preventDefault();
              scrollPrev();
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/30 text-white opacity-0 group-hover/slider:opacity-100 transition-opacity hover:bg-black/60"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              scrollNext();
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/30 text-white opacity-0 group-hover/slider:opacity-100 transition-opacity hover:bg-black/60"
          >
            <ChevronRight size={20} />
          </button>
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 z-30">
            {slides.map((_, i) => (
              <div key={i} className="h-1 w-4 rounded-full bg-white/30" />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
