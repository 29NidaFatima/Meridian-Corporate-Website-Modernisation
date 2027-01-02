"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import ResponsiveImage, { type ImageName } from "./ResponsiveImage";
type Slide = { image: ImageName; alt: string };
export default function Gallery({
  slides,
  label,
  wide = false,
  landscape = false,
  packaging = false,
  priority = false,
  controlsBelow = false,
}: {
  slides: Slide[];
  label: string;
  wide?: boolean;
  landscape?: boolean;
  packaging?: boolean;
  priority?: boolean;
  controlsBelow?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const start = useRef<{ x: number; y: number } | null>(null);
  function move(step: number) {
    setIndex((current) => (current + step + slides.length) % slides.length);
  }
  return (
    <div
      role="group"
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      className={`relative overflow-hidden bg-white ${landscape ? "pb-16" : ""} ${wide ? "mx-auto aspect-[2.5] max-w-[1536px] sm:aspect-[3.84]" : "rounded-2xl shadow-md"}`}
    >
      <div
        onTouchStart={({ touches }) => {
          start.current =
            touches.length === 1
              ? { x: touches[0].clientX, y: touches[0].clientY }
              : null;
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!start.current) return;
          const dx = changedTouches[0].clientX - start.current.x;
          const dy = changedTouches[0].clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5)
            move(dx < 0 ? 1 : -1);
        }}
        className={
          "gallery-frame touch-pan-y touch-pinch-zoom " +
          (wide
            ? "absolute inset-0"
            : landscape
              ? "relative aspect-[1.85]"
              : packaging
                ? "relative aspect-[1.75]"
                : "relative aspect-square")
        }
      >
        <ResponsiveImage
          key={slide.image}
          name={slide.image}
          alt={slide.alt}
          fill
          priority={priority}
          preload={priority && index === 0}
          sizes={
            wide
              ? "(min-width: 640px) min(100vw, 1536px), 154vw"
              : landscape
                ? "(min-width: 1024px) min(46vw, 624px), min(96vw, 700px)"
                : "(min-width: 768px) min(40vw, 512px), min(95vw, 512px)"
          }
          className={
            packaging
              ? "object-cover object-[center_56%]"
              : wide || (landscape && slide.image !== "chemical-overview")
                ? "object-cover"
                : "object-contain"
          }
        />
      </div>
      {!controlsBelow && !landscape && (
        <span
          aria-hidden
          className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-navy/85 px-3 py-1 text-xs text-white"
        >
          {index + 1} / {slides.length}
        </span>
      )}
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
          className={`absolute ${landscape ? "bottom-2.5 z-10" : controlsBelow ? "bottom-1.5" : "top-1/2 -translate-y-1/2"} rounded-full bg-navy/85 p-2.5 text-white shadow-sm hover:bg-navy ${step === 1 ? "right-2" : "left-2"}`}
          aria-label={step === 1 ? "Next image" : "Previous image"}
          onClick={() => move(step)}
        >
          {step === 1 ? <ChevronRight /> : <ChevronLeft />}
        </button>
      ))}
    </div>
  );
}
