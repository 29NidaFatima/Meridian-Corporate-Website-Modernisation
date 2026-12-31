import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import ResponsiveImage from "@/components/ResponsiveImage";
import BackToTop from "@/components/BackToTop";
import { pages } from "@/data/navigation";
import "./globals.css";
import { ContactDetails, ContactActions } from "@/components/Contact";
import company from "@/data/company.json";
const name = "Apex Meridian Co. Ltd";
export const metadata: Metadata = {
  title: { default: name, template: `%s | ${name}` },
  robots: { index: false, follow: false },
};
function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <ResponsiveImage
      name="apex"
      width={450}
      height={300}
      sizes={priority ? "(min-width: 640px) 160px, 112px" : "128px"}
      alt={name}
      priority={priority}
      className={priority ? "w-28 sm:w-40" : "w-24 sm:w-32"}
    />
  );
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-20 bg-white shadow-sm">
          <div className="bg-navy text-white">
            <div className="wrap flex items-center justify-between gap-2 py-1.5 text-sm">
              <ContactDetails compact />
              <a href="/product-list/" className="font-semibold md:hidden">
                Catalogue
              </a>
              <a
                className="shrink-0 py-1.5 font-semibold hover:text-emerald-200"
                href="#contact"
              >
                Contact Us
              </a>
            </div>
          </div>
          <div className="wrap flex items-center justify-between gap-2 py-1 font-semibold lg:text-sm xl:text-base">
            <Link href="/" className="flex items-center gap-3 text-navy">
              <Logo priority />
              <span className="text-sm sm:text-lg">
                {name}
                <span className="block text-xs text-brand sm:text-sm">
                  Trading in Industrial Chemicals and Services
                </span>
              </span>
            </Link>
            <Navigation />
          </div>
        </header>
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <footer className="mt-16 border-t-4 border-brand bg-slate-50 text-sm">
          <div className="wrap grid gap-8 py-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.75fr_1fr]">
            <div>
              <Logo />
              <p className="mt-4 font-semibold text-navy">
                Trading in Industrial Chemicals and Services
              </p>
              <p>{company.accreditation}</p>
            </div>
            <div>
              <h2>Quick Links</h2>
              {pages.map((p) => (
                <a key={p.href} className="block py-1" href={p.href}>
                  {p.label.replace(
                    "&",
                    p.href === "/product-and-services/" ? "And" : "and",
                  )}
                </a>
              ))}
              <a className="block py-2" href="#contact">
                Contact Us
              </a>
            </div>
            <section
              id="contact"
              tabIndex={-1}
              className="self-start rounded-xl border border-emerald-100 bg-white p-5 shadow-sm md:col-span-2 lg:col-span-1"
            >
              <h2>Contact Us</h2>
              <ContactDetails />
            </section>
          </div>
          <div className="bg-navy py-4 text-center text-sm text-white">
            Copyright © {new Date().getFullYear()} {name}
          </div>
        </footer>
        <BackToTop />
        <ContactActions />
      </body>
    </html>
  );
}
