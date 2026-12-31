"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { pages, products, overview, isActive } from "../data/navigation";

export default function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open && !expanded) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !nav.current?.contains(event.target))
        close();
    }
    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", close);
    };
  }, [open, expanded]);
  function close() {
    setOpen(false);
    setExpanded(false);
  }
  return (
    <nav
      ref={nav}
      className="shrink-0 lg:whitespace-nowrap"
      aria-label="Primary"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (expanded) {
            setExpanded(false);
            toggle.current?.focus();
          } else if (open) {
            close();
            menu.current?.focus();
          }
        }
      }}
    >
      <button
        ref={menu}
        aria-label="Menu"
        className="p-2 lg:hidden"
        aria-expanded={open}
        aria-controls="links"
        onClick={() => (open ? close() : setOpen(true))}
      >
        {open ? <X /> : <Menu />}
      </button>
      <ul
        id="links"
        className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[70dvh] overflow-auto bg-white shadow-lg lg:static lg:flex lg:overflow-visible lg:shadow-none`}
      >
        {pages.map(({ href, label }) => (
          <li
            key={href}
            className="relative"
            onMouseLeave={(e) => {
              if (
                href === overview &&
                !open &&
                !e.currentTarget.contains(document.activeElement)
              )
                setExpanded(false);
            }}
          >
            <div
              className={`flex items-center lg:rounded-lg ${isActive(path, href) ? "bg-brand text-white" : "text-navy hover:bg-green-50"}`}
            >
              <a
                className="grow px-3 py-3"
                href={href}
                aria-current={href === path ? "page" : undefined}
                onPointerEnter={(e) => {
                  if (href === overview && !open && e.pointerType === "mouse")
                    setExpanded(true);
                }}
                onClick={close}
              >
                {label}
              </a>
              {href === overview && (
                <button
                  ref={toggle}
                  aria-label="Product categories"
                  aria-expanded={expanded}
                  aria-controls="categories"
                  className="p-3"
                  onClick={() => setExpanded(!expanded)}
                >
                  <ChevronDown size={17} />
                </button>
              )}
            </div>
            {href === overview && (
              <ul
                id="categories"
                hidden={!expanded}
                className="bg-white pl-4 shadow-xl lg:absolute lg:w-80 lg:rounded-lg lg:border lg:border-slate-100 lg:p-2"
              >
                {products.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={close}
                      aria-current={path === item.href ? "page" : undefined}
                      className="block border-b border-gray-100 p-3 hover:bg-green-50"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
