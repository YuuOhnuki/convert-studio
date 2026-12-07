"use client";

import * as m from "motion/react-m";

/* eslint-disable @next/next/no-img-element -- static export, images are pre-optimized WebP */

/** Image that wipes in once when it scrolls into view. Used for work showcases only. */
export function RevealImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}) {
  const img = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={`block w-full transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-[1.025] ${className}`}
    />
  );
  // Above-the-fold (LCP) images render immediately without the reveal.
  if (priority) return <div className="overflow-hidden rounded-[var(--radius-panel)]">{img}</div>;
  return (
    <m.div
      initial={{ clipPath: "inset(12% 0 0 0)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
      className="overflow-hidden rounded-[var(--radius-panel)]"
    >
      {img}
    </m.div>
  );
}
