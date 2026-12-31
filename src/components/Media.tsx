import ResponsiveImage, { type ImageName } from "./ResponsiveImage";
export function Banner({
  image,
  alt,
  children,
}: {
  image: ImageName;
  alt: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[1536px] ${
        image === "inner-bg" || image === "inner-bg2"
          ? "aspect-[2560/807]"
          : "aspect-[2.6] sm:aspect-[3.8]"
      }`}
    >
      <ResponsiveImage
        name={image}
        alt={alt}
        fill
        priority
        preload
        sizes={
          image === "product-and-services" || image === "references-banner1"
            ? "(min-width: 1536px) 1850px, (min-width: 640px) 121vw, 176vw"
            : "min(100vw, 1536px)"
        }
        className={
          image === "slider1"
            ? "object-cover object-[center_60%]"
            : "object-cover"
        }
      />
      {children}
    </div>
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
