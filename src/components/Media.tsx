import ResponsiveImage, { type ImageName } from "./ResponsiveImage";
export function Banner({ image, alt }: { image: string; alt: string }) {
  return (
    <picture className="relative block aspect-[24/7]">
      <ResponsiveImage
        name={image as ImageName}
        alt={alt}
        fill
        priority
        sizes="100vw"
        pictureClassName="contents"
        className="object-cover"
      />
    </picture>
  );
}
export function Row({
  media,
  children,
  reverse = false,
}: {
  media: React.ReactNode;
  children: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <section
      className={`my-10 flex flex-col items-center gap-6 md:gap-10 ${reverse ? "md:flex-row-reverse" : "md:flex-row"}`}
    >
      <div className="w-full max-w-md md:w-1/3">{media}</div>
      <div className="w-full flex-1">{children}</div>
    </section>
  );
}
