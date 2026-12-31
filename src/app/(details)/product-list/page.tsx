import { Banner } from "@/components/Media";
import catalogue from "@/data/catalogue.json";
import { ChevronDown } from "lucide-react";
export const metadata = {
  title: "Product List",
  description:
    "Chemical products grouped by industry, from water treatment to personal care.",
};
export default function ProductList() {
  return (
    <>
      <Banner image="slider1" alt="Laboratory glassware" />
      <div className="mx-auto my-10 w-[88%] max-w-7xl">
        <h1 className="mb-9 text-center after:mx-auto">Product List</h1>
        {catalogue.map(({ title, items }) => (
          <details
            key={title}
            className="group my-3 overflow-hidden rounded-xl border border-emerald-100 shadow-sm"
          >
            <summary className="flex items-center justify-between gap-3 bg-emerald-50 px-5 py-4 text-sm font-semibold tracking-wide text-navy hover:bg-emerald-100 focus-visible:outline-offset-[-4px] group-open:bg-brand group-open:text-white [&::-webkit-details-marker]:hidden">
              {title}
              <ChevronDown
                aria-hidden
                size={20}
                className="shrink-0 group-open:rotate-180 motion-safe:transition-transform"
              />
            </summary>
            <ul className="gap-8 px-5 py-4 sm:columns-2 lg:columns-3">
              {items.map((item, i) => (
                <li
                  key={`${i}-${item}`}
                  className="product-item break-inside-avoid border-b border-slate-100 py-2 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </>
  );
}
