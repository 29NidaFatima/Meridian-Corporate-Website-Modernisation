"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import catalogue from "@/data/catalogue.json";

const industries = ["", ...catalogue.map(({ title }) => title)];
function industryLabel(title: string) {
  return title
    ? title
        .replace(/:$/, "")
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase())
    : "All industries";
}

function IndustryFilter({
  value,
  onChange,
}: {
  value: string;
  onChange: (title: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target))
        setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div
      ref={root}
      className="relative min-w-0 lg:text-sm xl:text-base"
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          close();
        }
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        const options = Array.from(list.current!.querySelectorAll("button"));
        const current = options.findIndex((option) => option === event.target);
        const step = event.key === "ArrowDown" ? 1 : -1;
        const next =
          current < 0
            ? industries.indexOf(value)
            : (current + step + options.length) % options.length;
        setOpen(true);
        requestAnimationFrame(() => options[next]?.focus());
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="industry-options"
        className="flex h-12 w-full items-center justify-between gap-2 rounded-lg border border-slate-300 bg-white px-3 text-left font-semibold text-navy hover:bg-green-50 aria-expanded:bg-emerald-50 aria-expanded:text-brand aria-expanded:[&>svg]:rotate-180"
        onClick={() => setOpen(!open)}
      >
        <span className="truncate">
          <span className="sr-only">Industry: </span>
          {industryLabel(value)}
        </span>
        <ChevronDown size={17} className="shrink-0" aria-hidden />
      </button>
      <ul
        id="industry-options"
        ref={list}
        hidden={!open}
        className="dropdown-panel absolute inset-x-0 top-full z-10 mt-1 max-h-[50dvh] overflow-y-auto"
      >
        {industries.map((title) => (
          <li key={title}>
            <button
              type="button"
              className="dropdown-item w-full text-left"
              aria-pressed={title === value}
              onClick={() => {
                onChange(title);
                close();
              }}
            >
              {industryLabel(title)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Catalogue() {
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const term = query.trim().toLowerCase();
  const groups = catalogue
    .filter(({ title }) => !industry || title === industry)
    .map(({ title, items }) => {
      const matches = items.filter((item) => item.toLowerCase().includes(term));
      return { title, matches };
    })
    .filter(({ matches }) => matches.length);
  const count = groups.reduce(
    (total, group) => total + group.matches.length,
    0,
  );

  return (
    <>
      <div className="grid gap-3 rounded-xl bg-navy p-4 shadow-md md:grid-cols-[2fr_minmax(18rem,1fr)]">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-3.5 left-3 text-brand"
            size={20}
            aria-hidden
          />
          <input
            ref={search}
            type="search"
            aria-label="Search products"
            placeholder="Search products by name"
            className="h-12 w-full rounded-lg border border-slate-300 bg-white pr-3 pl-10 text-navy placeholder:text-navy hover:bg-green-50 focus:bg-emerald-50 focus:shadow-none focus:outline-hidden"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <IndustryFilter value={industry} onChange={setIndustry} />
      </div>
      <div className="mt-2 flex min-h-11 items-center justify-between gap-2 text-sm">
        <p role="status">
          {count
            ? `${count} ${count === 1 ? "entry" : "entries"}`
            : "No matches. Try another product or industry."}
        </p>
        {(query || industry) && (
          <button
            className="shrink-0 py-2 font-semibold text-brand hover:underline"
            onClick={() => {
              setQuery("");
              setIndustry("");
              search.current?.focus();
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {groups.map(({ title, matches }) => (
        <details
          key={`${title}:${term}:${industry}`}
          open={Boolean(term || industry)}
          className="group my-3 overflow-hidden rounded-xl border border-emerald-100 bg-white shadow-sm"
        >
          <summary className="flex items-center gap-3 bg-emerald-50 px-5 py-4 text-sm font-semibold tracking-wide text-navy hover:bg-emerald-100 focus-visible:outline-offset-[-4px] group-open:bg-brand group-open:text-white [&::-webkit-details-marker]:hidden">
            {title}
            <span className="ml-auto rounded-full bg-white px-3 py-1 text-xs text-brand">
              {matches.length}
            </span>
            <ChevronDown
              aria-hidden
              size={20}
              className="shrink-0 group-open:rotate-180 motion-safe:transition-transform"
            />
          </summary>
          <ul className="gap-8 px-4 py-3 md:columns-2 xl:columns-3">
            {matches.map((item, index) => (
              <li
                key={`${index}-${item}`}
                className="product-item break-inside-avoid border-b border-slate-100 py-2.5 text-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </>
  );
}
