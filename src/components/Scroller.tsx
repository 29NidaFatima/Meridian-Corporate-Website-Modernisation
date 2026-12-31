"use client";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
export default function Scroller({ children }: { children: ReactNode }) {
  const viewport = useRef<HTMLDivElement>(null);
  const holdUntil = useRef(0);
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
          if (now >= holdUntil.current) {
            let next = position.current + elapsed * 0.04;
            if (next >= half) next %= half;
            position.current = next;
            if (Math.abs(row.scrollLeft - next) > 0.01) {
              row.scrollLeft = next;
            }
            lastApplied.current = row.scrollLeft;
          } else {
            position.current = row.scrollLeft;
            lastApplied.current = row.scrollLeft;
          }
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  function move(direction: number) {
    const row = viewport.current;
    if (!row) return;
    const half = row.scrollWidth / 2;
    if (!half) return;
    const step = Math.max(row.clientWidth * 0.8, 160);
    const base = row.scrollLeft % half;
    if (Math.abs(base - row.scrollLeft) > 0.5) row.scrollLeft = base;
    let target = base + direction * step;
    if (target >= half) target = 0;
    if (target < 0) target = Math.max(0, half - step);
    holdUntil.current = performance.now() + (reducedMotion ? 0 : 450);
    row.scrollTo({
      left: target,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  function handlePointer(event: PointerEvent<HTMLDivElement>) {
    setHovered(event.type === "pointerenter");
  }

  const label = reducedMotion
    ? "Automatic carousel paused for reduced motion"
    : userPaused
      ? "Play client carousel"
      : "Pause client carousel";

  return (
    <div onPointerEnter={handlePointer} onPointerLeave={handlePointer}>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Previous clients"
          className="shrink-0 rounded-full bg-navy p-2 text-white hover:bg-brand motion-safe:transition-colors"
          onClick={() => move(-1)}
        >
          <ChevronLeft />
        </button>
        <div
          ref={viewport}
          role="region"
          aria-label="Client logo carousel"
          tabIndex={0}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="flex flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
          aria-label="Next clients"
          className="shrink-0 rounded-full bg-navy p-2 text-white hover:bg-brand motion-safe:transition-colors"
          onClick={() => move(1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="mt-2 flex justify-center">
        <button
          type="button"
          aria-label={label}
          aria-pressed={reducedMotion ? undefined : userPaused}
          disabled={reducedMotion}
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-navy hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-60 motion-safe:transition-colors"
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
    </div>
  );
}
