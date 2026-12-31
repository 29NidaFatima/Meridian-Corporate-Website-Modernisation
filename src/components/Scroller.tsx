"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
export default function Scroller({ children }: { children: React.ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  function move(direction: number) {
    const row = list.current;
    if (!row) return;
    const end = row.scrollWidth - row.clientWidth;
    const next = row.scrollLeft + direction * row.clientWidth;
    row.scrollLeft =
      direction > 0 && row.scrollLeft >= end - 1
        ? 0
        : direction < 0 && row.scrollLeft <= 1
          ? end
          : next;
  }
  return (
    <div className="flex items-center gap-1">
      <button
        aria-label="Previous clients"
        className="rounded-full bg-navy p-2 text-white hover:bg-brand"
        onClick={() => move(-1)}
      >
        <ChevronLeft />
      </button>
      <ul
        ref={list}
        tabIndex={0}
        aria-label="Our clients"
        className="flex flex-1 snap-x snap-mandatory overflow-x-auto motion-safe:scroll-smooth [scrollbar-width:none]"
      >
        {children}
      </ul>
      <button
        aria-label="Next clients"
        className="rounded-full bg-navy p-2 text-white hover:bg-brand"
        onClick={() => move(1)}
      >
        <ChevronRight />
      </button>
    </div>
  );
}
