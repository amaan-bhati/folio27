import Image from "next/image";
import type { Entry, Photo } from "./data";

/* Small paper props for the community spread. Sizes are design px. */

export function Tape({ className = "" }: { className?: string }) {
  return (
    <span
      data-tape
      aria-hidden
      className={`absolute h-22 w-74 bg-[#e4dccb]/80 shadow-[0_1px_2px_rgba(0,0,0,0.12)] [clip-path:polygon(2%_8%,98%_0,100%_92%,0_100%)] ${className}`}
    />
  );
}

export function PaperClip({ className = "" }: { className?: string }) {
  return (
    <svg data-clip viewBox="0 0 20 56" aria-hidden className={`absolute w-16 text-[#7d7a74] drop-shadow-[0_2px_1px_rgba(0,0,0,0.25)] ${className}`}>
      <path
        d="M14 18 V44 a5 5 0 0 1 -10 0 V8 a4 4 0 0 1 8 0 V40 a1.6 1.6 0 0 1 -3.2 0 V14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Pin({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute size-12 rounded-full bg-[radial-gradient(circle_at_35%_30%,#cfcac0,#6f6a62_70%)] shadow-[0_2px_3px_rgba(0,0,0,0.35)] ${className}`}
    />
  );
}

/** A photo print with a white border. `frame` adds a second print peeking out behind it. */
export function Print({
  photo,
  className = "",
  frame = false,
  children,
}: {
  photo: Photo;
  className?: string;
  frame?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <figure data-print className={`absolute ${className}`}>
      {frame && (
        <span aria-hidden className="absolute inset-0 translate-x-8 -translate-y-6 rotate-[2.5deg] border border-rule bg-[#f6f3ed]" />
      )}
      <div data-print-inner className="group relative border border-[#dcd5c8] bg-[#f7f4ee] p-9 shadow-[0_calc(var(--spacing)*8)_calc(var(--spacing)*18)_rgba(40,30,20,0.22)] transition-[rotate,scale,translate] duration-700 ease-[cubic-bezier(.2,.8,.1,1)] hover:z-10 hover:-translate-y-6 hover:scale-[1.03] hover:rotate-[-1deg]">
        <div className="overflow-hidden">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.w}
            height={photo.h}
            quality={90}
            sizes="(min-width: 1024px) 20vw, 80vw"
            className="h-auto w-full sepia-[0.25] transition-[filter,scale] duration-1000 group-hover:scale-[1.04] group-hover:sepia-0"
          />
        </div>
      </div>
      {children}
    </figure>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <dt className="pt-2 text-[length:calc(var(--spacing)*8)] font-semibold tracking-[0.14em] text-graphite/85 uppercase">
      {children}
    </dt>
  );
}

/** One chapter of community work: number, title, facts and a closing line in italics. */
export function EntryBlock({ entry }: { entry: Entry }) {
  return (
    <article data-entry className={`absolute ${entry.place} max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full`}>
      <p data-entry-n className="font-serif text-[length:calc(var(--spacing)*22)] italic leading-none">
        {entry.n}
      </p>
      <span data-entry-rule className="mt-6 block h-px w-24 bg-graphite/70" />

      <h3 className="mt-16 font-serif text-[length:calc(var(--spacing)*25)] leading-[1.12] tracking-[-0.015em] whitespace-nowrap max-lg:whitespace-normal">
        {entry.title.map((t) => (
          <span key={t} className="block">
            {t}
          </span>
        ))}
      </h3>

      <dl className="mt-16 grid grid-cols-[calc(var(--spacing)*76)_1fr] gap-y-6 font-serif text-[length:calc(var(--spacing)*10.5)] leading-[1.45]">
        <Label>Role</Label>
        <dd>{entry.role}</dd>
        <Label>Duration</Label>
        <dd className="flex items-center gap-6 whitespace-nowrap">
          {entry.from}
          <span className="inline-block h-px w-8 bg-current" />
          {entry.to}
        </dd>
        <div className="col-span-2">
          <Label>Contribution</Label>
          <dd className="mt-4">{entry.contribution}</dd>
        </div>
        <Label>Reach</Label>
        <dd>{entry.reach}</dd>
      </dl>

      <p className="mt-16 font-serif text-[length:calc(var(--spacing)*11.5)] leading-[1.5] whitespace-nowrap italic max-lg:whitespace-normal">
        {entry.tagline.map((t) => (
          <span key={t} className="block">
            {t}
          </span>
        ))}
      </p>
    </article>
  );
}

/** A pencil arrow; the stroke is drawn in with DrawSVG. */
export function PencilArrow({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg data-hand viewBox="0 0 60 60" aria-hidden className={`absolute text-pencil ${className}`}>
      <path data-hand-stroke d={d} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
