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
        image="product-and-services"
        alt="Industrial chemical containers"
      />
      <div className="bg-slate-50 py-6">
        <h1 className="wrap">Product & Services</h1>
        <ProductLinks overview />
      </div>
      <div className="wrap">
        <Row
          media={
            <Gallery
              label="Product packaging"
              controlsBelow
              slides={[
                { image: "product1a", alt: "Bulk containers and drums" },
                { image: "product-2A", alt: "Containers in a warehouse" },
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
