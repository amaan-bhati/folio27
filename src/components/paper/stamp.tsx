/**
 * A round rubber stamp: text set along the ring, a small monogram in the
 * middle. Sizes follow the parent's --spacing (1 design px).
 */
export function Stamp({
  ring,
  center,
  className = "",
  tone = "text-graphite/80",
}: {
  ring: [string, string];
  center: React.ReactNode;
  className?: string;
  /** Ink colour class for the whole stamp. */
  tone?: string;
}) {
  const id = ring.join("-").replace(/\W+/g, "");
  return (
    <div data-stamp className={`aspect-square ${tone} ${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <path id={`${id}-top`} d="M 18 60 A 42 42 0 0 1 102 60" />
          <path id={`${id}-bottom`} d="M 14 60 A 46 46 0 0 0 106 60" />
        </defs>
        <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="60" cy="60" r="35" fill="none" stroke="currentColor" strokeWidth="0.7" />
        <circle cx="12" cy="60" r="1.4" fill="currentColor" />
        <circle cx="108" cy="60" r="1.4" fill="currentColor" />
        <text className="fill-current font-sans text-[8.2px] tracking-[0.22em] uppercase">
          <textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">
            {ring[0]}
          </textPath>
        </text>
        <text className="fill-current font-sans text-[8.2px] tracking-[0.22em] uppercase">
          <textPath href={`#${id}-bottom`} startOffset="50%" textAnchor="middle">
            {ring[1]}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-center font-serif leading-[0.92]">
        {center}
      </div>
    </div>
  );
}
