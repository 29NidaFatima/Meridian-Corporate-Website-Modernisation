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
      <Banner image="slider1" alt="Laboratory glassware" />
      <div className="wrap">
        <Row
          media={
            <Gallery
              label="Water tank cleaning"
              controlsBelow
              slides={[
                {
                  image: "watery",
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
          <h1>Cleaning And Disinfection Services</h1>
          {copy.slice(0, 6).map((text) => (
            <p className="whitespace-pre-line" key={text}>
              {text}
            </p>
          ))}
        </Row>
        {copy.slice(6).map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </>
  );
}
