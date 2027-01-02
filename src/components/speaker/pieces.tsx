import { PaperClip, Tape } from "@/components/community/pieces";
import type { Talk } from "./data";

/* Stage props for "The Speaker". Sizes are design px (see --spacing on the section). */

/** Velvet: vertical folds built from a repeating gradient. */
export const VELVET =
  "bg-[repeating-linear-gradient(90deg,#0c0806_0,#241a14_calc(var(--spacing)*12),#3a2c22_calc(var(--spacing)*19),#2a1f18_calc(var(--spacing)*26),#100b08_calc(var(--spacing)*38))]";

/** A curtain panel: folds plus light falling off towards the floor. */
export function Velvet({ className = "", ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div aria-hidden className={`${VELVET} ${className}`} {...rest}>
      <span className="absolute inset-0 bg-linear-to-b from-black/55 via-transparent to-black/70" />
    </div>
  );
}

/** Gold bullion fringe along the bottom of the valance. */
export function Fringe({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`relative ${className}`}>
      <span className="block h-7 bg-linear-to-b from-[#7a5a34] to-[#4a341d]" />
      <span className="block h-20 bg-[repeating-linear-gradient(90deg,#8f6d40_0_calc(var(--spacing)*2),#3b2a17_calc(var(--spacing)*2)_calc(var(--spacing)*3.5),transparent_calc(var(--spacing)*3.5)_calc(var(--spacing)*5))] mask-b-from-40%" />
    </div>
  );
}

/** A row of audience heads in silhouette, from two offset layers of ellipses. */
export function Audience({ className = "" }: { className?: string }) {
  return (
    <div
      data-audience
      aria-hidden
      className={`pointer-events-none bg-[radial-gradient(ellipse_38%_46%_at_50%_100%,#050302_98%,transparent),radial-gradient(ellipse_34%_42%_at_50%_100%,#0a0705_98%,transparent)] bg-size-[calc(var(--spacing)*58)_calc(var(--spacing)*64),calc(var(--spacing)*47)_calc(var(--spacing)*80)] bg-position-[0_100%,calc(var(--spacing)*21)_100%] bg-repeat-x ${className}`}
    />
  );
}

/** A handwritten chalk-white note in the dark. */
export function StageNote({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <div data-hand className={`pointer-events-none absolute font-hand text-[length:calc(var(--spacing)*18)] leading-[1.35] text-cream/70 select-none ${className}`}>
      {lines.map((l) => (
        <span key={l} data-hand-line className="block whitespace-nowrap">
          {l}
        </span>
      ))}
      <svg viewBox="0 0 80 14" className="mt-2 h-auto w-[3.4em] text-cream/60" aria-hidden>
        <path data-hand-stroke d="M2 11 C 20 7, 44 4, 78 2" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    </div>
  );
}

const label = "text-[length:calc(var(--spacing)*7.5)] font-semibold tracking-[0.16em] text-graphite/75 uppercase";
const fact = "mt-3 font-serif text-[length:calc(var(--spacing)*10.5)] leading-[1.3] text-graphite";

/** A session card: old programme stock with a double ruled frame. */
export function TalkCard({ talk }: { talk: Talk }) {
  return (
    <article data-talk className={`group relative ${talk.tilt} max-lg:rotate-0`}>
      {talk.holder === "clip" && <PaperClip className="-top-22 right-34 z-10 rotate-6" />}
      {talk.holder === "tape" && <Tape className="-top-10 left-1/2 z-10 -translate-x-1/2 -rotate-2" />}
      <div className="relative h-full border border-[#cbbd9f] bg-[#ebe2ce] p-7 text-graphite shadow-[0_calc(var(--spacing)*18)_calc(var(--spacing)*30)_rgba(0,0,0,0.55)] transition-[translate,rotate,box-shadow] duration-700 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:-translate-y-18 group-hover:-rotate-1 group-hover:shadow-[0_calc(var(--spacing)*34)_calc(var(--spacing)*44)_rgba(0,0,0,0.6)]">
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[url(/hero/grain.png)] opacity-60 mix-blend-multiply" />
        <div className="relative h-full border border-[#8f7f62]/70 p-3">
          <div className="flex h-full flex-col border border-[#8f7f62]/40 px-14 pt-12 pb-12">
            <p className="flex items-baseline justify-between">
              <span className="font-serif text-[length:calc(var(--spacing)*12)]">{talk.n}</span>
              {talk.kind && <span className={label}>{talk.kind}</span>}
            </p>
            <h3 className="mt-6 font-serif text-[length:calc(var(--spacing)*20)] leading-[1.06]">
              {talk.title[0]}
              <br />
              {talk.title[1]}
            </h3>
            <p className="mt-6 text-[length:calc(var(--spacing)*8.5)] tracking-[0.14em] uppercase">{talk.date}</p>
            <span className="mt-10 block h-px bg-graphite/30" />
            <dl className="mt-10 grid grid-cols-2 gap-x-10 gap-y-8">
              <div>
                <dt className={label}>Audience</dt>
                <dd className={fact}>{talk.audience}</dd>
              </div>
              <div>
                <dt className={label}>Organizer</dt>
                <dd className={fact}>{talk.organizer}</dd>
              </div>
              <div className="col-span-2">
                <dt className={label}>Location</dt>
                <dd className={fact}>{talk.location}</dd>
              </div>
            </dl>
            <p className="mt-10 mb-14 font-serif text-[length:calc(var(--spacing)*10)] leading-[1.5] text-graphite/85">{talk.blurb}</p>
            <a href={talk.href} className={`mt-auto inline-flex w-max items-center gap-6 ${label} text-graphite`}>
              View session
              <span className="transition-[translate] duration-500 group-hover:translate-x-4">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
