/** A registration mark, as printed in the margins of proofs. */
export function Crosshair({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      <path d="M12 0v8M12 16v8M0 12h8M16 12h8" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}
