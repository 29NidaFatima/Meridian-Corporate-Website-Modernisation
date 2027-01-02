import { Banner } from "@/components/Media";
import Catalogue from "@/components/Catalogue";

export const metadata = {
  title: "Product List",
  description:
    "Chemical products grouped by industry, from water treatment to personal care.",
};

export default function ProductList() {
  return (
    <>
      <Banner image="slider1" alt="Laboratory glassware" title="Product List" />
      <div className="wrap my-8 max-w-[69rem]">
        <Catalogue />
      </div>
    </>
  );
}
