import Gallery from "@/components/Gallery";
import { Banner } from "@/components/Media";
import ResponsiveImage, { type ImageName } from "@/components/ResponsiveImage";
import company from "@/data/company.json";
const photos = [
  {
    src: "logistics-tanker",
    alt: "Bulk delivery tanker at the loading station",
  },
  {
    src: "logistics-plant",
    alt: "Technician inspecting transfer lines at a storage facility",
  },
  {
    src: "logistics-warehouse",
    alt: "Forklift handling a bulk container in a warehouse",
  },
];
export const metadata = {
  title: "Logistics & Warehouse",
  description: "Delivery planning, storage, transport and stock availability.",
};
export default function Logistics() {
  return (
    <>
      <Banner
        image="transport-truck-fleet"
        alt=""
        title="Logistics & Warehouse"
        label="Apex Meridian Co. Ltd"
      />
      <div className="wrap my-10">
        <Gallery
          wide
          priority
          label="Logistics and warehouse"
          slides={[
            {
              image: "warehouse-storage-racks",
              alt: "Warehouse storage racks",
            },
            {
              image: "transport-truck-fleet",
              alt: "Trucks lined up for transport",
            },
          ]}
        />
        <div className="my-6 grid gap-5 md:grid-cols-3">
          {photos.map(({ src, alt }, i) => (
            <section
              className="overflow-hidden rounded-2xl bg-white shadow-sm"
              key={src}
            >
              <ResponsiveImage
                name={src as ImageName}
                sizes="(min-width: 768px) min(30vw, 404px), 91vw"
                alt={alt}
                className="aspect-video h-auto w-full object-cover"
              />
              <div className="p-5 lg:p-7">
                <h2>
                  {
                    [
                      "Delivery Planning",
                      "Transport & Storage",
                      "Stock Availability",
                    ][i]
                  }
                </h2>
                <p>{company.logistics[i]}</p>
              </div>
            </section>
          ))}
        </div>
        <p className="text-center text-sm">
          Images are illustrative. Fleet ownership is unverified.
        </p>
      </div>
    </>
  );
}
