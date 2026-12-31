import Image from "next/image";
import Scroller from "./Scroller";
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
function Mark({ id }: { id: number }) {
  return (
    <div className="grid h-28 place-items-center rounded-lg border border-slate-200 bg-white p-2">
      <Image
        src={`/images/clients/${id}.webp`}
        width={id <= 8 ? 150 : 159}
        height={id <= 8 ? 88 : 105}
        className="max-h-24 w-auto max-w-full object-contain"
        alt={clients[id]}
      />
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
        <li
          className="min-w-0 shrink-0 basis-1/2 snap-start px-1 sm:basis-1/3 md:basis-1/4 lg:basis-1/6"
          key={id}
        >
          <Mark id={id} />
        </li>
      ))}
    </Scroller>
  );
}
