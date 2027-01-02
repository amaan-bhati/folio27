/**
 * A handwritten margin note. Lines are revealed left to right on scroll
 * (see data-hand in the section timelines); the pencil flourish underneath
 * is drawn with DrawSVG.
 */
export function HandNote({
  lines,
  className = "",
  flourish = true,
}: {
  lines: string[];
  className?: string;
  flourish?: boolean;
}) {
  return (
    <div data-hand className={`pointer-events-none font-hand text-pencil select-none ${className}`}>
      {lines.map((l) => (
        <span key={l} data-hand-line className="block whitespace-nowrap">
          {l}
        </span>
      ))}
      {flourish && (
        <svg viewBox="0 0 80 14" className="mt-[0.2em] h-auto w-[3.4em] text-pencil/80" aria-hidden>
          <path
            data-hand-stroke
            d="M2 11 C 20 7, 44 4, 78 2 M10 13 C 28 10, 48 8, 66 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
