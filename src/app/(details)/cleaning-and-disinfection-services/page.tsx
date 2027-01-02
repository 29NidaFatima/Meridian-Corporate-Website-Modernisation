import { Banner, Row } from "@/components/Media";
import Gallery from "@/components/Gallery";
import copy from "@/data/cleaning.json";
export const metadata = {
  title: "Cleaning And Disinfection Services",
  description:
    "Overhead and underground water storage, contamination signs and tank cleaning.",
};
export default function Cleaning() {
  return (
    <>
      <Banner
        image="logistics-plant"
        alt="Technician inspecting pipework beside industrial storage tanks"
        title="Cleaning And Disinfection Services"
      />
      <div className="wrap">
        <Row
          media={
            <Gallery
              label="Water tank cleaning"
              controlsBelow
              slides={[
                {
                  image: "building-plumbing-diagram",
                  alt: "Building water storage and plumbing diagram",
                },
                {
                  image: "cleaningl-ezgif",
                  alt: "Sediment in a water tank before cleaning and clear water after cleaning",
                },
              ]}
            />
          }
        >
          <p>{copy.introduction}</p>
          <h2 className="mt-6 mb-3 after:hidden">
            Signs Your Water Tank Needs Cleaning
          </h2>
          <ul className="list-disc space-y-1 pl-5 marker:text-brand">
            {copy.signs.map((sign) => (
              <li key={sign}>{sign}</li>
            ))}
          </ul>
          <p className="mt-5 rounded-r-lg border-l-4 border-brand bg-emerald-50 px-4 py-3">
            {copy.advice}
          </p>
        </Row>
        <div className="grid gap-5 md:grid-cols-2">
          {copy.tanks.map(({ title, description }) => (
            <section
              key={title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-7"
            >
              <h2>{title}</h2>
              <p>{description}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
