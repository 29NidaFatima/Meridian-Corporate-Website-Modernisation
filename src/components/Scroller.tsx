"use client";
import { Pause, Play } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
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
          let next = position.current + elapsed * 0.04;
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

  const label = reducedMotion
    ? "Automatic carousel paused for reduced motion"
    : userPaused
      ? "Play client carousel"
      : "Pause client carousel";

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
        tabIndex={0}
        className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <ul aria-label="Our clients" className="flex shrink-0">
          {children}
        </ul>
        <ul aria-hidden="true" className="flex shrink-0">
          {children}
        </ul>
      </div>
      <button
        type="button"
        aria-label={label}
        aria-pressed={reducedMotion ? undefined : userPaused}
        disabled={reducedMotion}
        className="sr-only focus:not-sr-only focus:absolute focus:left-1/2 focus:top-full focus:z-10 focus:mt-2 focus:inline-flex focus:-translate-x-1/2 focus:items-center focus:gap-1 focus:rounded-full focus:border focus:border-slate-200 focus:bg-white focus:px-3 focus:py-1 focus:text-xs focus:font-medium focus:text-navy focus:hover:border-brand focus:hover:text-brand focus:disabled:cursor-not-allowed focus:disabled:opacity-60 motion-safe:transition-colors"
        onClick={() => setUserPaused((paused) => !paused)}
      >
        {userPaused || reducedMotion ? (
          <Play aria-hidden size={14} />
        ) : (
          <Pause aria-hidden size={14} />
        )}
        {reducedMotion ? "Reduced motion" : userPaused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
