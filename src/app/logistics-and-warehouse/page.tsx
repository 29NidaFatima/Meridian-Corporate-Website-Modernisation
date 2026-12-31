import Gallery from "@/components/Gallery";
import { Row } from "@/components/Media";
import ResponsiveImage, { type ImageName } from "@/components/ResponsiveImage";
import company from "@/data/company.json";
const photos = [
  {
    src: "logist1",
    width: 350,
    height: 277,
    alt: "Road tanker at the depot — review mockup",
  },
  {
    src: "logist2",
    width: 350,
    height: 277,
    alt: "Supply tanker — review mockup",
  },
  {
    src: "logistics2",
    width: 553,
    height: 452,
    alt: "Forklift handling a bulk container",
  },
];
export const metadata = {
  title: "Logistics & Warehouse",
  description: "Delivery planning, storage, transport and stock availability.",
};
export default function Logistics() {
  return (
    <>
      <Gallery
        wide
        priority
        label="Logistics and warehouse"
        slides={[
          { image: "lg-2", alt: "Warehouse storage racks" },
          { image: "lg-1a-ezgi", alt: "Trucks lined up for transport" },
        ]}
      />
      <div className="wrap my-10">
        <h1 className="text-center after:mx-auto">LOGISTICS &amp; WAREHOUSE</h1>
        {photos.map(({ src, width, height, alt }, i) => (
          <Row
            key={src}
            reverse={i === 1}
            media={
              <ResponsiveImage
                name={src as ImageName}
                width={width}
                height={height}
                sizes="(min-width: 768px) min(31vw, 427px), min(93vw, 448px)"
                alt={alt}
                className="mx-auto w-full rounded-xl shadow-sm"
              />
            }
          >
            <p>{company.logistics[i]}</p>
          </Row>
        ))}
        <p className="text-center text-sm">
          Tanker branding shown for review only. Fleet ownership is unverified.
        </p>
      </div>
    </>
  );
}
