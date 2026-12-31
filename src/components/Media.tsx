import Image from "next/image";
export function Banner({ image, alt }: { image: string; alt: string }) {
  return (
    <picture className="relative block aspect-[24/7]">
      <source media="(max-width: 640px)" srcSet={`/images/${image}-800.webp`} />
      <Image
        src={`/images/${image}.webp`}
        alt={alt}
        fill
        loading="eager"
        fetchPriority="high"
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
