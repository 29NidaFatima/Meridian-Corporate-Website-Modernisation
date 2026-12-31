import Image from "next/image";
import Gallery from "@/components/Gallery";
import { Row } from "@/components/Media";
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
      <div className="hero">
        <p>
          Setting a new standard for
          <strong>Chemical Sales &amp; Distribution</strong>
        </p>
        <picture>
          <source
            media="(max-width: 640px)"
            srcSet="/images/slider1a-800.webp"
          />
          <Image
            src="/images/slider1a.webp"
            alt="Chemical tanker, processing plant and laboratory glassware"
            width={1920}
            height={699}
            loading="eager"
            fetchPriority="high"
            className="w-full"
          />
        </picture>
      </div>
      <div className="wrap">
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
          <h1>About Us</h1>
          {company.introduction.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p>{company.accreditation}</p>
          <p className="font-semibold text-navy">
            Our Core management team includes the following members:
          </p>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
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
              <div className="relative mx-auto aspect-[1.55] max-w-xs">
                <Image
                  src={`/images/${image}.webp`}
                  alt=""
                  fill
                  className="rounded-xl object-contain"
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
