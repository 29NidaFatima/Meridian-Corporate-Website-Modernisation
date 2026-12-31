import images from "@/data/images.json";

export type ImageName = keyof typeof images;

type ImageMeta = { width: number; height: number; widths: number[] };

const manifest = images as Record<string, ImageMeta>;

export default function ResponsiveImage({
  name,
  alt,
  sizes = "100vw",
  priority = false,
  preload = false,
  fill = false,
  className = "",
  pictureClassName,
  width,
  height,
}: {
  name: ImageName;
  alt: string;
  sizes?: string;
  priority?: boolean;
  preload?: boolean;
  fill?: boolean;
  className?: string;
  pictureClassName?: string;
  width?: number;
  height?: number;
}) {
  const meta = manifest[name];
  if (!meta) throw new Error(`Unknown image: ${name}`);
  const { width: naturalWidth, height: naturalHeight, widths } = meta;
  const avif = widths.map((w) => `/images/${name}-${w}.avif ${w}w`).join(", ");
  const webp = [
    ...widths
      .filter((w) => w < naturalWidth)
      .map((w) => `/images/${name}-${w}.webp ${w}w`),
    `/images/${name}.webp ${naturalWidth}w`,
  ].join(", ");
  const imageClass = [fill ? "absolute inset-0 h-full w-full" : "", className]
    .filter(Boolean)
    .join(" ");
  return (
    <picture className={pictureClassName ?? (fill ? "contents" : "block")}>
      {preload && (
        <link
          rel="preload"
          as="image"
          type="image/avif"
          imageSrcSet={avif}
          imageSizes={sizes}
          fetchPriority="high"
        />
      )}
      {["values2", "drt-ezgif", "cleaningl-ezgif", "welcome"].includes(
        name,
      ) && <source type="image/svg+xml" srcSet={`/images/${name}.svg`} />}
      <source type="image/avif" srcSet={avif} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      <img
        src={`/images/${name}.webp`}
        srcSet={webp}
        sizes={sizes}
        width={width ?? naturalWidth}
        height={height ?? naturalHeight}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
        className={imageClass}
      />
    </picture>
  );
}
