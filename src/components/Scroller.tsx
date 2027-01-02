"use client";
import {
  createContext,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
export const CarouselCopy = createContext(false);
export default function Scroller({ children }: { children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const lastApplied = useRef(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(true);
  const active =
    !userPaused && !hovered && !focused && !reducedMotion && inView;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const row = viewport.current;
    if (!row || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    // Do not wait for the state update when the page loads with reduced motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const row = viewport.current;
    if (!row) return;
    position.current = row.scrollLeft;
    lastApplied.current = row.scrollLeft;
    let frame = 0;
    let previous = performance.now();
    const tick = (now: number) => {
      const row = viewport.current;
      const elapsed = Math.min(now - previous, 64);
      previous = now;
      if (row) {
        const half = row.scrollWidth / 2;
        if (half > row.clientWidth) {
          // WebKit truncates fractional scrollLeft values, so track the
          // fractional position separately and apply whole pixels.
          if (Math.abs(row.scrollLeft - lastApplied.current) > 0.5) {
            position.current = row.scrollLeft;
          }
          let next = position.current + elapsed * 0.08;
          if (next >= half) next %= half;
          position.current = next;
          if (Math.abs(row.scrollLeft - next) > 0.01) {
            row.scrollLeft = next;
          }
          lastApplied.current = row.scrollLeft;
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  function handlePointer(event: PointerEvent<HTMLDivElement>) {
    setHovered(event.type === "pointerenter");
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setFocused(false);
    }
  }

  return (
    <div
      className="relative"
      onPointerEnter={handlePointer}
      onPointerLeave={handlePointer}
      onFocus={() => setFocused(true)}
      onBlur={handleBlur}
    >
      <div
        ref={viewport}
        role="region"
        aria-label="Client logo carousel"
        aria-describedby="carousel-help"
        onKeyDown={(event) => {
          if (
            event.key !== " " ||
            event.target !== event.currentTarget ||
            reducedMotion
          )
            return;
          event.preventDefault();
          if (!event.repeat) setUserPaused((paused) => !paused);
        }}
        tabIndex={0}
        className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <ul aria-label="Our clients" className="flex shrink-0">
          {children}
        </ul>
        <ul aria-hidden="true" className="flex shrink-0">
          <CarouselCopy.Provider value={true}>{children}</CarouselCopy.Provider>
        </ul>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <span id="carousel-help" className="sr-only" aria-live="polite">
          {reducedMotion
            ? "Automatic scrolling is disabled for reduced motion."
            : userPaused
              ? "Paused. Press Space to resume after leaving the carousel."
              : "Press Space to keep scrolling paused after leaving the carousel."}
        </span>
        <a
          className="inline-flex min-h-11 items-center rounded-full border border-brand px-4 text-sm font-semibold text-brand hover:bg-navy hover:text-white"
          href="/references/"
        >
          View all references →
        </a>
      </div>
    </div>
  );
}
