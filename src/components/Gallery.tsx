"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import ResponsiveImage, { type ImageName } from "./ResponsiveImage";
type Slide = { image: ImageName; alt: string };
export default function Gallery({
  slides,
  label,
  wide = false,
  priority = false,
  controlsBelow = false,
}: {
  slides: Slide[];
  label: string;
  wide?: boolean;
  priority?: boolean;
  controlsBelow?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  return (
    <div
      role="group"
      aria-label={label}
      className={`relative overflow-hidden bg-white ${wide ? "mx-auto aspect-[2.5] max-w-[1536px] sm:aspect-[3.84]" : "rounded-2xl shadow-md"}`}
    >
      <div className={wide ? "absolute inset-0" : "relative aspect-[1.15]"}>
        <ResponsiveImage
          name={slide.image}
          alt={slide.alt}
          fill
          priority={priority}
          preload={priority && index === 0}
          sizes={
            wide
              ? "(min-width: 640px) min(100vw, 1536px), 154vw"
              : "(min-width: 768px) min(31vw, 427px), min(93vw, 448px)"
          }
          className={wide ? "object-cover" : "object-contain"}
        />
      </div>
      {controlsBelow && (
        <div className="flex h-14 items-center justify-center gap-2 bg-slate-50 text-sm font-semibold text-navy">
          <span aria-hidden="true">
            {index + 1} / {slides.length}
          </span>
        </div>
      )}
      <span className="sr-only" aria-live="polite">
        {index + 1} of {slides.length}: {slide.alt}
      </span>
      {[-1, 1].map((step) => (
        <button
          key={step}
          className={`absolute ${controlsBelow ? "bottom-1.5" : "top-1/2 -translate-y-1/2"} rounded-full bg-navy/85 p-2.5 text-white shadow-sm hover:bg-navy ${step === 1 ? "right-2" : "left-2"}`}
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
