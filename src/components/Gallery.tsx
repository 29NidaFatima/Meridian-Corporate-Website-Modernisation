"use client";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
type Slide = { image: string; alt: string };
export default function Gallery({
  slides,
  label,
  wide = false,
}: {
  slides: Slide[];
  label: string;
  wide?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  return (
    <div
      role="group"
      aria-label={label}
      className={`relative overflow-hidden bg-white ${wide ? "aspect-[3.84]" : "aspect-[1.15] rounded-2xl shadow-md"}`}
    >
      <picture>
        {wide && (
          <source
            media="(max-width: 640px)"
            srcSet={`/images/${slide.image}-800.webp`}
          />
        )}
        <Image
          src={`/images/${slide.image}.webp`}
          alt={slide.alt}
          fill
          loading="eager"
          fetchPriority="high"
          className={wide ? "object-cover" : "object-contain"}
        />
      </picture>
      <span className="sr-only" aria-live="polite">
        {index + 1} of {slides.length}: {slide.alt}
      </span>
      {[-1, 1].map((step) => (
        <button
          key={step}
          className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-navy/80 p-2 text-white hover:bg-navy ${step === 1 ? "right-2" : "left-2"}`}
          aria-label={step === 1 ? "Next image" : "Previous image"}
          onClick={() =>
            setIndex((index + step + slides.length) % slides.length)
          }
        >
          {step === 1 ? <ChevronRight /> : <ChevronLeft />}
        </button>
      ))}
    </div>
  );
}
