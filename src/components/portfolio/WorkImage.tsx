/* eslint-disable @next/next/no-img-element -- static export with prebuilt responsive variants */
import images from "@/content/works-images.json";

export function workImageUrl(image: keyof typeof images, width?: number) {
  return `/images/works/${image}${width ? `-${width}` : ""}.webp?v=${images[image].version}`;
}

export function WorkImage({
  image,
  alt,
  sizes,
  priority = false,
  className = "",
}: {
  image: keyof typeof images;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const { widths } = images[image];
  const maxWidth = widths[widths.length - 1];
  return (
    <img
      src={workImageUrl(image)}
      srcSet={widths
        .map((width) => `${workImageUrl(image, width === maxWidth ? undefined : width)} ${width}w`)
        .join(", ")}
      sizes={sizes}
      alt={alt}
      width={maxWidth}
      height={maxWidth === 780 ? 1560 : 900}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={`block w-full object-cover object-top ${className}`}
    />
  );
}
