/**
 * CONVERT. wordmark — geometric monoline letters drawn as strokes, clipped to the
 * cap band, ending in the square brand period. Same geometry as /public/logos/*.svg.
 */
export const LOGO_VIEWBOX = "8 0 708 100";

export function LogoPaths({
  ink = "currentColor",
  dot = "#2563EB",
  clipId = "cv-cap",
}: {
  ink?: string;
  dot?: string;
  clipId?: string;
}) {
  return (
    <>
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="716" height="100" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`} fill="none" stroke={ink} strokeWidth="16">
        {/* C */}
        <path d="M90.2 23 A42 42 0 1 0 90.2 77" />
        {/* O */}
        <circle cx="164" cy="50" r="42" />
        {/* N */}
        <path d="M236 0 V100 M304 0 V100 M232 -6 L308 106" />
        {/* V */}
        <path d="M330 -8 L371 104 M412 -8 L371 104" />
        {/* E */}
        <path d="M436 0 V100 M428 8 H494 M428 50 H488 M428 92 H494" />
        {/* R */}
        <path d="M516 0 V100 M508 8 H546 A25 25 0 0 1 546 58 H508 M540 58 L578 110" />
        {/* T */}
        <path d="M598 8 H678 M638 0 V100" />
      </g>
      <rect x="692" y="76" width="24" height="24" fill={dot} />
    </>
  );
}

export function Logo({
  className = "",
  dark = false,
  id = "logo",
}: {
  className?: string;
  dark?: boolean;
  id?: string;
}) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={className}
      role="img"
      aria-label="CONVERT STUDIO"
      xmlns="http://www.w3.org/2000/svg"
    >
      <LogoPaths dot={dark ? "#60A5FA" : "#2563EB"} clipId={`${id}-clip`} />
    </svg>
  );
}
