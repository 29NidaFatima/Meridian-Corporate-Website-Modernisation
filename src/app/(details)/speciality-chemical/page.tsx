import { Banner } from "@/components/Media";
import groups from "@/data/specialities.json";
export const metadata = {
  title: "Speciality Chemical",
  description:
    "Boiler, cooling and waste water chemicals, reverse osmosis services, water treatment and membranes.",
};
export default function Speciality() {
  return (
    <>
      <Banner image="inner-bg2" alt="">
        <h1 className="absolute top-1/2 left-[49%] mb-0 -translate-y-1/2 text-[min(5vw,4.8rem)] leading-none font-bold tracking-tight text-navy after:hidden">
          SPECIALITY <span className="block text-ocean">CHEMICALS</span>
        </h1>
      </Banner>
      <div className="wrap mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(({ title, items }, i) => (
          <section
            key={title}
            className={`rounded-xl p-7 shadow-sm ${i % 2 ? "bg-brand text-white" : "border border-yellow-200 bg-yellow-50 text-navy"}`}
          >
            <h2 className="text-center text-xl text-inherit after:hidden">
              {title}
            </h2>
            <ul className="list-disc pl-5">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
