import type { Entry } from "./data";

/*
 * A clothbound book lying face up: spine on the left, page block showing on
 * the right and bottom, a bronze corner guard and a ribbon marker. On hover
 * the cover lifts open on its spine. Sizes are design px.
 */

const tiny = "text-[length:calc(var(--spacing)*9)] font-semibold tracking-[0.18em] uppercase";

function Clock({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={className}>
      <circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M8 4.2V8l2.6 1.6" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function Book({ entry }: { entry: Entry }) {
  const Tag = entry.href ? "a" : "div";
  return (
    <article data-book className="group relative perspective-[calc(var(--spacing)*1600)]">
      {/* pages peeking out from under the cover */}
      <span
        aria-hidden
        className="absolute top-6 -right-6 -bottom-7 left-10 rounded-r-[calc(var(--spacing)*3)] bg-[repeating-linear-gradient(0deg,#efe8da_0_calc(var(--spacing)*1.4),#d9cfbc_calc(var(--spacing)*1.4)_calc(var(--spacing)*2))] shadow-[0_calc(var(--spacing)*12)_calc(var(--spacing)*22)_rgba(60,40,20,0.22)]"
      />

      <Tag
        {...(entry.href ? { href: entry.href } : {})}
        data-cover
        className="relative flex h-full min-h-340 origin-left flex-col rounded-r-[calc(var(--spacing)*3)] bg-[#e3d9c6] pt-28 pr-26 pb-22 pl-42 text-graphite shadow-[inset_calc(var(--spacing)*-1)_0_0_rgba(0,0,0,0.06),0_calc(var(--spacing)*2)_calc(var(--spacing)*4)_rgba(60,40,20,0.18)] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:-translate-y-6 group-hover:-rotate-y-[16deg] max-lg:min-h-300 max-md:min-h-220 max-md:pl-30 max-md:pr-16"
      >
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-r-[inherit] bg-[url(/hero/grain.png)] opacity-70 mix-blend-multiply" />
        {/* spine */}
        <span aria-hidden className="absolute inset-y-0 left-0 w-14 bg-linear-to-r from-[#bfb196] via-[#d8cdb8] to-[#e3d9c6] shadow-[calc(var(--spacing)*1)_0_0_rgba(0,0,0,0.08)]" />
        {/* bronze corner guard */}
        <span data-corner aria-hidden className="absolute top-0 right-0 size-30 bg-linear-to-bl from-[#8a7248] to-[#5d4a2b] [clip-path:polygon(0_0,100%_0,100%_100%)]" />

        <p className={`relative ${tiny}`}>No. {entry.n}</p>
        <h3 className="relative mt-16 font-serif text-[length:calc(var(--spacing)*20)] leading-[1.3] max-md:text-[length:calc(var(--spacing)*19)]">
          {entry.title}
        </h3>
        <span className="relative mt-16 block h-px w-30 bg-graphite/50" />
        <p className="relative mt-16 font-serif text-[length:calc(var(--spacing)*11)] leading-[1.75] text-graphite/80 max-lg:text-[length:calc(var(--spacing)*13)] max-md:hidden">
          {entry.excerpt}
        </p>
        <p className={`relative mt-auto flex items-center gap-8 pt-18 ${tiny} text-[length:calc(var(--spacing)*8.5)]`}>
          <Clock className="w-14" />
          {entry.minutes} min read
        </p>
        <ul className="relative mt-14 flex flex-wrap gap-6 max-md:hidden">
          {entry.tags.map((t) => (
            <li key={t} data-tag className={`border border-graphite/40 px-7 py-3 ${tiny} text-[length:calc(var(--spacing)*7)] tracking-[0.12em]`}>
              {t}
            </li>
          ))}
        </ul>
      </Tag>

      {/* ribbon marker */}
      <span
        data-ribbon
        aria-hidden
        className="absolute -bottom-26 left-22 h-34 w-16 origin-top bg-linear-to-b from-[#5d4a2b] to-[#6f5a36] [clip-path:polygon(0_0,100%_0,100%_100%,50%_76%,0_100%)] transition-[rotate] duration-700 group-hover:rotate-6"
      />
    </article>
  );
}
