import Gallery from "@/components/Gallery";
import { Banner, Row } from "@/components/Media";
import company from "@/data/company.json";
import ProductLinks from "@/components/ProductLinks";
export const metadata = {
  title: "Product & Services",
  description:
    "Bulk chemical, speciality chemical, cleaning and disinfection services and product lists.",
};
export default function Overview() {
  return (
    <>
      <Banner
        label="Apex Meridian Co. Ltd"
        title="Product & Services"
        image="logistics-warehouse"
        alt="Industrial chemical containers stored on warehouse shelving"
      />
      <div className="pt-8">
        <ProductLinks overview />
      </div>
      <div className="wrap">
        <Row
          media={
            <Gallery
              label="Product packaging"
              packaging
              controlsBelow
              slides={[
                {
                  image: "bulk-chemical-containers",
                  alt: "Bulk containers and drums",
                },
                {
                  image: "warehouse-chemical-drums",
                  alt: "Chemical drums and bulk containers on warehouse pallets",
                },
              ]}
            />
          }
        >
          {company.overview.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Row>
      </div>
    </>
  );
}
