import Gallery from "@/components/Gallery";
import { ArrowRight } from "lucide-react";
import ProductLinks from "@/components/ProductLinks";
import ResponsiveImage, { type ImageName } from "@/components/ResponsiveImage";
import { ClientStrip } from "@/components/Clients";
import company from "@/data/company.json";
import principles from "@/data/principles.json";
import catalogue from "@/data/catalogue.json";
import clients from "@/data/client-logos.json";
import { overview } from "@/data/navigation";
export const metadata = {
  title: { absolute: "About Us | Apex Meridian Co. Ltd" },
  description:
    "Apex Meridian Co. Ltd — Trading in Industrial Chemicals and Services.",
};
export default function Home() {
  return (
    <>
      <div className="hero">
        <ResponsiveImage
          name="homepage-hero"
          sizes="100vw"
          priority
          alt="Illuminated chemical processing towers at night"
          preload
          fill
          className="hero-bg object-cover object-[65%_55%]"
        />
        <div className="wrap grid flex-1 items-center gap-10 py-[clamp(44px,6vw,84px)] lg:grid-cols-[1fr_40%]">
          <div>
            <p className="text-xs font-bold tracking-widest text-brand uppercase sm:text-sm">
              Setting a new standard for
            </p>
            <h1 className="mt-3 mb-6 text-[clamp(2rem,4.4vw,4rem)] leading-[1.08] tracking-tight after:hidden">
              Chemical Sales{" "}
              <span className="block text-brand">&amp; Distribution</span>
            </h1>
            <p className="max-w-[580px]">
              Headquartered in Jeddah, Saudi Arabia—serving as our clients’
              trusted supplier and growth partner for bulk and speciality
              industrial chemicals across the region.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                className="inline-flex items-center gap-3 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-navy"
                href="/product-list/"
              >
                Find products <ArrowRight size={17} aria-hidden />
              </a>
              <a href={overview}>Product &amp; Services</a>
            </div>
          </div>
          <aside className="profile">
            <div className="flex justify-between">
              <strong>Corporate Profile</strong> Jeddah · KSA
            </div>
            <dl className="grid grid-cols-2">
              {[
                [
                  catalogue.reduce((sum, c) => sum + c.items.length, 0),
                  "Chemical Catalogue Entries",
                ],
                [catalogue.length, "Core Industry Sectors"],
                [Object.keys(clients).length, "Reference Client Partners"],
                ["Bulk & LTL", "Road Tankers & IBC Supply"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
        <div className="hero-caption">
          <div className="wrap flex flex-wrap justify-between gap-3">
            Liquid &amp; Solid Industrial Chemicals{" "}
            <span>Western Region · Saudi Arabia</span>
          </div>
        </div>
      </div>
      <div className="bg-slate-50 py-6">
        <ProductLinks />
      </div>
      <div className="wrap home-sections">
        <section className="about grid gap-10 lg:grid-cols-[1fr_40%]">
          <div>
            <h2>About Us</h2>
            {company.introduction.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p>{company.accreditation}</p>
          </div>
          <aside className="leadership">
            <strong>Executive Leadership</strong>
            <p>Our Core management team includes the following members:</p>
            <dl>
              {company.management.map(([person, role]) => (
                <div key={person}>
                  <dt>{person}</dt>
                  <dd className="text-sm">{role}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </section>
        <div className="principles grid gap-5 md:grid-cols-2 lg:gap-6">
          {principles.map(({ title, image, paragraphs }) => (
            <section
              key={title}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <ResponsiveImage
                name={image as ImageName}
                alt={
                  image === "values2"
                    ? "Reliability, integrity, quality, innovation and teamwork"
                    : image === "drt-ezgif"
                      ? "Integrity, honesty, accountability and ethics"
                      : ""
                }
                sizes="(min-width: 768px) min(45vw, 612px), 91vw"
                className="card-image"
              />
              <div className="p-5 sm:p-7">
                <h2>{title}</h2>
                {paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      <section className="distribution" aria-labelledby="industries-title">
        <div className="wrap grid items-center gap-7 lg:grid-cols-[50%_1fr] lg:gap-10">
          <figure className="relative">
            <Gallery
              label="About Us"
              landscape
              slides={[
                {
                  image: "chemical-overview",
                  alt: "Road tanker, chemical processing plant and laboratory glassware",
                },
                {
                  image: "laboratory-pipette",
                  alt: "Laboratory pipette and glassware",
                },
                {
                  image: "industrial-road-tanker",
                  alt: "Road tanker at an industrial facility",
                },
              ]}
            />
            <figcaption>Specialized warehouses across KSA</figcaption>
          </figure>
          <div>
            <strong>Regional Footprint</strong>
            <h2 id="industries-title">
              Company Overview &amp; <em>Industries Served</em>
            </h2>
            <p>{company.distribution}</p>
            <ul
              aria-label="Industries served"
              className="mt-5 flex flex-wrap gap-2"
            >
              {company.industries.map((industry) => (
                <li key={industry}>{industry}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <div className="wrap home-sections">
        <h2 className="text-center after:mx-auto">Our Clients</h2>
        <ClientStrip />
      </div>
    </>
  );
}
