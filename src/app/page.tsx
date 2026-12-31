import Gallery from "@/components/Gallery";
import { ArrowRight } from "lucide-react";
import ProductLinks from "@/components/ProductLinks";
import { Row } from "@/components/Media";
import ResponsiveImage, { type ImageName } from "@/components/ResponsiveImage";
import { ClientStrip } from "@/components/Clients";
import company from "@/data/company.json";
import principles from "@/data/principles.json";
export const metadata = {
  title: { absolute: "About Us | Apex Meridian Co. Ltd" },
  description:
    "Apex Meridian Co. Ltd — Trading in Industrial Chemicals and Services.",
};
export default function Home() {
  return (
    <>
      <div className="hero mx-auto grid w-[93%] max-w-7xl items-center md:grid-cols-[44%_56%]">
        <div className="pt-8 pb-3 md:py-12">
          <p className="text-xs font-bold tracking-widest text-brand uppercase sm:text-sm">
            Setting a new standard for
          </p>
          <h1 className="mt-3 mb-6 text-[clamp(2rem,4.4vw,4rem)] leading-[1.08] tracking-tight after:hidden">
            Chemical Sales{" "}
            <span className="block text-brand">&amp; Distribution</span>
          </h1>
          <a
            className="inline-flex items-center gap-3 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-navy"
            href="/product-list/"
          >
            Find products <ArrowRight size={17} aria-hidden />
          </a>
        </div>
        <ResponsiveImage
          name="slider1a"
          alt="Chemical tanker, processing plant and laboratory glassware"
          priority
          sizes="(min-width: 1377px) 717px, (min-width: 768px) 52.1vw, 93vw"
          preload
          className="w-full"
        />
      </div>
      <div className="bg-slate-50 py-6">
        <ProductLinks />
      </div>
      <div className="wrap home-sections">
        <Row
          media={
            <Gallery
              label="About Us"
              slides={[
                {
                  image: "about1",
                  alt: "Road tanker at an industrial facility",
                },
                { image: "about2", alt: "Laboratory pipette and glassware" },
              ]}
            />
          }
        >
          <h2>About Us</h2>
          {company.introduction.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p>{company.accreditation}</p>
          <p className="font-semibold text-navy">
            Our Core management team includes the following members:
          </p>
          <dl className="mt-3 grid gap-4 rounded-xl bg-slate-50 p-5 sm:grid-cols-2">
            {company.management.map(([person, role]) => (
              <div key={person} className="border-l-2 border-brand pl-3">
                <dt className="font-semibold text-navy">{person}</dt>
                <dd className="text-sm">{role}</dd>
              </div>
            ))}
          </dl>
        </Row>
        {principles.map(({ title, image, paragraphs }, i) => (
          <Row
            key={title}
            reverse={i % 2 === 0}
            media={
              <div className="mx-auto max-w-sm">
                <ResponsiveImage
                  name={image as ImageName}
                  alt=""
                  sizes="(min-width: 1240px) 384px, (min-width: 768px) 31vw, min(93vw, 384px)"
                  className="w-full rounded-xl shadow-sm"
                />
              </div>
            }
          >
            <h2>{title}</h2>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {title === "Integrity Sustainability" && (
              <p>{company.distribution}</p>
            )}
          </Row>
        ))}
        <h2 className="text-center after:mx-auto">Our Client</h2>
        <ClientStrip />
      </div>
    </>
  );
}
