"use client";
import { useContext, useRef, useState } from "react";
import { X } from "lucide-react";
import Scroller, { CarouselCopy } from "./Scroller";
import clientLogos from "@/data/client-logos.json";
const clients: Record<number, string> = {
  1: "NOMAC",
  2: "Doosan",
  3: "ALUPCO",
  4: "Almarai",
  5: "Rainbow",
  6: "Cortina",
  7: "FrieslandCampina",
  8: "Gulfmaid",
  9: "Afia",
  10: "Radwa Chicken",
  11: "Aloyoun Water",
  12: "Alsorayai Group",
  13: "Jamjoom Pharma",
  14: "Patchi",
  15: "UCIC",
  16: "Goody",
  17: "SAWACO",
  18: "BRC",
  19: "WESCO",
};
const logos = clientLogos as Record<
  number,
  { src: string; width: number; height: number; widths?: number[] }
>;
function Mark({ id, compact = false }: { id: number; compact?: boolean }) {
  const logo = logos[id];
  const avif = logo.src.endsWith(".webp")
    ? logo.src.replace(/\.webp$/, ".avif")
    : null;
  return (
    <div
      className={`grid place-items-center rounded-xl border border-slate-200 bg-white ${compact ? "h-28 p-2.5" : "h-32 px-3 py-4"}`}
    >
      <picture className="contents">
        {avif && <source type="image/avif" srcSet={avif} />}
        <img
          src={logo.src}
          width={logo.width}
          height={logo.height}
          alt={clients[id]}
          loading="lazy"
          decoding="async"
          className="h-auto w-full max-w-[260px] object-contain"
          style={{
            maxWidth: `min(100%, ${Math.min(260, Math.round(((compact ? 88 : 94) * logo.width) / logo.height))}px)`,
          }}
        />
      </picture>
    </div>
  );
}
const order = [
  8, 7, 6, 5, 4, 3, 2, 1, 9, 10, 12, 11, 13, 14, 15, 17, 16, 19, 18,
];

function ClientButton({
  id,
  compact,
  show,
}: {
  id: number;
  compact: boolean;
  show: () => void;
}) {
  const copy = useContext(CarouselCopy);
  return (
    <button
      type="button"
      className="client-button"
      tabIndex={copy ? -1 : 0}
      aria-haspopup="dialog"
      aria-label={clients[id]}
      onClick={show}
    >
      <Mark id={id} compact={compact} />
      <span>{clients[id]}</span>
    </button>
  );
}
function Clients({ compact = false }: { compact?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const items = order.map((id) => (
    <li key={id} className={compact ? "w-44 shrink-0 px-1.5 lg:w-48" : ""}>
      <ClientButton
        id={id}
        compact={compact}
        show={() => {
          setSelected(id);
          dialog.current?.showModal();
        }}
      />
    </li>
  ));
  return (
    <>
      {compact ? (
        <Scroller>{items}</Scroller>
      ) : (
        <ul
          aria-label="Client references"
          className="my-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          {items}
        </ul>
      )}
      <dialog
        ref={dialog}
        aria-labelledby="client-name"
        className="m-auto w-[min(90vw,26rem)] rounded-2xl bg-white text-navy shadow-xl backdrop:bg-navy/75"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="p-6 pt-14">
          <button
            className="absolute top-2 right-2 rounded-full bg-emerald-50 p-3"
            aria-label="Close client details"
            onClick={() => dialog.current?.close()}
          >
            <X size={18} />
          </button>
          {selected && (
            <>
              <Mark id={selected} />
              <h2
                id="client-name"
                className="mt-5 mb-0 text-center after:mx-auto"
              >
                {clients[selected]}
              </h2>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
export function ClientGrid() {
  return <Clients />;
}
export function ClientStrip() {
  return <Clients compact />;
}
