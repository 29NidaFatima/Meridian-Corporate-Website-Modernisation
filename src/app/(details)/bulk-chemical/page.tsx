import { Banner } from "@/components/Media";
import company from "@/data/company.json";
export const metadata = {
  title: "Bulk Chemical",
  description: "Basic inorganic and organic commodity chemicals.",
};
export default function Bulk() {
  return (
    <>
      <Banner image="inner-bg" alt="Storage tanks and road tankers" />
      <div className="wrap my-10">
        <h1>Bulk Basic Chemicals</h1>
        <p>{company.bulk}</p>
      </div>
    </>
  );
}
