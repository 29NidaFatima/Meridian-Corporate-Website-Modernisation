import { Banner } from "@/components/Media";
import ResponsiveImage from "@/components/ResponsiveImage";
import company from "@/data/company.json";
export const metadata = {
  title: "Bulk Chemical",
  description: "Basic inorganic and organic commodity chemicals.",
};
export default function Bulk() {
  return (
    <>
      <Banner
        image="logistics-tanker"
        alt="Road tanker at a bulk chemical loading station"
        title="Bulk Basic Chemicals"
      />
      <div className="wrap intro-card grid items-center gap-6 md:grid-cols-[40%_1fr] lg:gap-10">
        <ResponsiveImage
          name="bulk-chemical-containers"
          alt="Bulk containers and drums"
          sizes="(min-width:768px) min(38vw, 640px), min(90vw, 480px)"
          pictureClassName="mx-auto block w-full max-w-[480px] md:max-w-[640px]"
          className="aspect-[2/1] w-full object-cover object-[center_56%]"
        />
        <div>
          <h2>Bulk Supply &amp; Distribution</h2>
          <p className="max-w-[75ch]">{company.bulk}</p>
          <a
            href="/product-list/"
            className="mt-5 inline-block font-semibold text-brand no-underline"
          >
            Browse the product list →
          </a>
        </div>
      </div>
    </>
  );
}
