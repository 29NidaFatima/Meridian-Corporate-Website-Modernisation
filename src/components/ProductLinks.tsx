import {
  ArrowUpRight,
  Drum,
  FlaskConical,
  ListFilter,
  SprayCan,
} from "lucide-react";
import { products } from "@/data/navigation";

const icons = [Drum, FlaskConical, SprayCan, ListFilter];
const descriptions = [
  "Commodity acids, alkalis & tanker supply",
  "Boiler, cooling, RO & water treatment",
  "Underground & overhead tank care",
  "Search all chemical products",
];

export default function ProductLinks({ overview = false }) {
  return (
    <div className="wrap services grid grid-cols-2 gap-3 lg:grid-cols-4">
      {products.map(({ label, href }, index) => {
        const Icon = icons[index];
        return (
          <a
            key={href}
            href={href}
            data-number={`0${index + 1}`}
            className="group flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-snug font-semibold text-navy shadow-sm hover:border-brand hover:text-brand hover:shadow-md sm:flex-row sm:items-center sm:text-base"
          >
            <span className="rounded-lg bg-emerald-50 p-2 text-brand group-hover:bg-brand group-hover:text-white max-sm:self-start">
              <Icon aria-hidden />
            </span>
            <div>
              {overview && label === "Product List" ? "Product Lists" : label}
              <small>{descriptions[index]}</small>
            </div>
            <ArrowUpRight
              className="ml-auto hidden shrink-0 text-brand sm:block"
              size={18}
              aria-hidden
            />
          </a>
        );
      })}
    </div>
  );
}
