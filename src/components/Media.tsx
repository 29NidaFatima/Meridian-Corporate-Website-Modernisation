import ResponsiveImage, { type ImageName } from "./ResponsiveImage";
export function Banner({
  image,
  alt,
  title,
  label = "Product & Services",
}: {
  image: ImageName;
  alt: string;
  title: string;
  label?: string;
}) {
  return (
    <div className="page-banner">
      <ResponsiveImage
        name={image}
        alt={alt}
        fill
        priority
        preload
        sizes="(max-width: 768px) 100vw, 62vw"
        className={`object-cover ${image === "laboratory" ? "object-[50%_33%]" : image === "slider1" ? "object-[80%_60%]" : "object-[65%_center]"}`}
      />
      <div className="wrap">
        <span>{label}</span>
        <h1>{title}</h1>
      </div>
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
      <div className="w-full max-w-lg md:w-[40%]">{media}</div>
      <div className="w-full flex-1">{children}</div>
    </section>
  );
}
