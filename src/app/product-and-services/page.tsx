import Gallery from "@/components/Gallery";
import { Banner, Row } from "@/components/Media";
import company from "@/data/company.json";
import { products } from "@/data/navigation";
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
      <div className="wrap">
        <Row
          media={
            <Gallery
              label="Product packaging"
              slides={[
                { image: "product1a", alt: "Bulk containers and drums" },
                { image: "product-2A", alt: "Containers in a warehouse" },
              ]}
            />
          }
        >
          <h1>Product & Services</h1>
          {company.overview.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Row>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {products.map(({ label, href }) => (
            <a
              key={href}
              className="grid place-items-center rounded-xl bg-brand px-3 py-6 text-center font-semibold text-white shadow-sm hover:bg-navy hover:shadow-lg"
              href={href}
            >
              {label === "Product List" ? "Product Lists" : label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
