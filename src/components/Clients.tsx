import Scroller from "./Scroller";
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
  const base = logo.src.replace(/\.webp$/, "");
  const srcSet = (format: string) =>
    logo.widths
      ?.map((w) => `${base}${w === logo.width ? "" : `-${w}`}.${format} ${w}w`)
      .join(", ");
  const sizes = compact
    ? "auto, (min-width: 1024px) 160px, (min-width: 640px) 144px, 112px"
    : "auto, (min-width: 768px) min(23.25vw - 38px, 260px), min(46.5vw - 34px, 260px)";
  return (
    <div
      className={`grid place-items-center rounded-xl border border-slate-200 bg-white ${compact ? "h-28 p-2.5" : "h-32 px-3 py-4"}`}
    >
      <picture className="contents">
        {logo.widths && (
          <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
        )}
        <img
          src={logo.src}
          srcSet={srcSet("webp")}
          sizes={logo.widths ? sizes : undefined}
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
export function ClientGrid() {
  return (
    <ul
      aria-label="Client references"
      className="my-10 grid grid-cols-2 gap-4 md:grid-cols-4"
    >
      {[
        8, 7, 6, 5, 4, 3, 2, 1, 9, 10, 12, 11, 13, 14, 15, 17, 16, 19, 18, 1,
      ].map((id, i) => (
        <li key={i}>
          <Mark id={id} />
        </li>
      ))}
    </ul>
  );
}
export function ClientStrip() {
  return (
    <Scroller>
      {[1, 2, 3, 4, 5, 6, 7, 8].map((id) => (
        <li className="w-36 shrink-0 px-1.5 sm:w-44 lg:w-48" key={id}>
          <Mark id={id} compact />
        </li>
      ))}
    </Scroller>
  );
}
