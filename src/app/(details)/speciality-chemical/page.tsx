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
      <Banner
        image="laboratory"
        alt="Technician preparing samples in a chemical laboratory"
        title="Speciality Chemicals"
      />
      <div className="wrap mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(({ title, items }) => (
          <section key={title} className="rounded-xl bg-white p-7 shadow-sm">
            <h2>{title}</h2>
            <ul className="list-disc pl-5 marker:text-brand">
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
