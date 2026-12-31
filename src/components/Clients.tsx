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
  { src: string; width: number; height: number }
>;
function Mark({ id }: { id: number }) {
  const logo = logos[id];
  const isRaster = logo.src.endsWith(".webp");
  const base = logo.src.slice(0, -5);
  const hasSmall = isRaster && logo.width > 320;
  const avif = hasSmall
    ? `${base}-320.avif 320w, ${base}.avif ${logo.width}w`
    : `${base}.avif ${logo.width}w`;
  const webp = hasSmall
    ? `${base}-320.webp 320w, ${logo.src} ${logo.width}w`
    : `${logo.src} ${logo.width}w`;
  return (
    <div className="grid h-28 place-items-center rounded-lg border border-slate-200 bg-white p-2">
      <picture className="contents">
        {isRaster && (
          <source
            type="image/avif"
            srcSet={avif}
            sizes="(min-width: 1024px) 220px, (min-width: 768px) 260px, 150px"
          />
        )}
        <img
          src={logo.src}
          srcSet={isRaster ? webp : undefined}
          sizes={
            isRaster
              ? "(min-width: 1024px) 220px, (min-width: 768px) 260px, 150px"
              : undefined
          }
          width={logo.width}
          height={logo.height}
          alt={clients[id]}
          loading="lazy"
          decoding="async"
          className="max-h-24 w-auto max-w-full object-contain"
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
          <Mark id={id} />
        </li>
      ))}
    </Scroller>
  );
}
