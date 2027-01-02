import { Banner } from "@/components/Media";
import ResponsiveImage from "@/components/ResponsiveImage";
import { ClientGrid } from "@/components/Clients";
export const metadata = {
  title: "References",
  description: "Apex Meridian Co. Ltd — client references.",
};
export default function References() {
  return (
    <>
      <Banner
        image="references-banner1"
        alt="Industrial processing facility"
        title="References"
        label="Client Portfolio"
      />
      <div className="wrap">
        <section className="intro-card grid items-center md:grid-cols-[1.4fr_1fr]">
          <ResponsiveImage
            name="welcome"
            alt=""
            width={406}
            height={229}
            sizes="min(93vw,406px)"
            pictureClassName="order-last"
            className="mx-auto w-full max-w-[406px]"
          />
          <div>
            <p>
              When you think of life as a journey full of discoveries, it’s hard
              not to regard every stop as a learning experience. That’s why
              we’re dedicated to exploring our clients’ ever-changing needs as
              they navigate today’s globalized world and provide them with the
              adequate solutions to keep pace with the demands of their
              customers.
            </p>
            <p>
              In these uncertain times, experience and solid support are crucial
              to balance the fickleness in the market. We constantly remain at
              your service to benefit you with our timely deliveries to meet
              your requirements in a sustainable way.
            </p>
          </div>
        </section>
        <ClientGrid />
      </div>
    </>
  );
}
