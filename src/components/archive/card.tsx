import Image from "next/image";
import type { Project } from "./data";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 8" className={`h-auto shrink-0 ${className}`} aria-hidden>
      <path d="M0 4h14.5M11 1l3.5 3-3.5 3" fill="none" stroke="currentColor" strokeWidth={1} />
    </svg>
  );
}

const FACTS = [
  ["Client", "client"],
  ["Role", "role"],
  ["Year", "year"],
  ["Stack", "stack"],
  ["Status", "status"],
] as const;

/**
 * One project, printed on a sheet of paper with two loose sheets under it.
 * All sizes are design px (the section sets --spacing to 1 design px).
 */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const n = String(index + 1).padStart(2, "0");

  return (
    <article data-card data-tags={project.tags.join(" ")} className="group relative">
      {/* loose sheets underneath, fanned a little further on hover */}
      <div
        data-sheet
        className="absolute inset-0 translate-x-5 translate-y-6 rotate-[1.4deg] border border-rule/70 bg-[#eee8dd] shadow-[0_calc(var(--spacing)*3)_calc(var(--spacing)*8)_rgba(40,30,20,0.12)] transition-[rotate,translate] duration-700 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:translate-x-9 group-hover:translate-y-9 group-hover:rotate-[2.6deg]"
      />
      <div
        data-sheet
        className="absolute inset-0 -translate-x-3 translate-y-3 rotate-[-0.9deg] border border-rule/70 bg-[#f0ebe1] transition-[rotate,translate] duration-700 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:-translate-x-7 group-hover:translate-y-5 group-hover:rotate-[-2deg]"
      />

      <a
        data-top
        href={`#${project.slug}`}
        className="relative flex h-full flex-col border border-rule/80 bg-sheet p-14 shadow-[0_calc(var(--spacing)*2)_calc(var(--spacing)*5)_rgba(40,30,20,0.12)] transition-[translate,rotate,box-shadow] duration-700 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:-translate-y-8 group-hover:rotate-[-0.5deg] group-hover:shadow-[0_calc(var(--spacing)*22)_calc(var(--spacing)*34)_rgba(40,30,20,0.22)]"
      >
        <div className="relative overflow-hidden bg-graphite">
          <Image
            src={project.image.src}
            alt={`${project.title} screenshot`}
            width={project.image.w}
            height={project.image.h}
            quality={90}
            sizes="(min-width: 1024px) 28vw, 90vw"
            className="h-auto w-full grayscale-[0.35] transition-[scale,filter] duration-1000 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:scale-[1.045] group-hover:grayscale-0"
          />
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_calc(var(--spacing)*18)_rgba(0,0,0,0.35)]" />
        </div>

        <div className="mt-14 grid flex-1 grid-cols-[1fr_auto] max-lg:grid-cols-1 max-lg:gap-y-16">
          <div className="pr-16">
            <p className="text-[length:calc(var(--spacing)*8.5)] font-medium tracking-[0.2em] text-graphite/80 uppercase">
              Project <span className="ml-3">{n}</span>
            </p>
            <h3 className="mt-4 font-serif text-[length:calc(var(--spacing)*23)] leading-[1.15] tracking-[-0.01em]">
              {project.title}
            </h3>
            <p className="mt-10 max-w-220 font-serif text-[length:calc(var(--spacing)*11)] leading-[1.55] text-pencil">
              {project.blurb}
            </p>
          </div>

          <dl className="grid h-fit w-158 grid-cols-[auto_1fr] items-baseline gap-x-18 gap-y-7 border-l border-rule pl-16 max-lg:w-full max-lg:border-l-0 max-lg:pl-0">
            {FACTS.map(([label, key]) => (
              <div key={key} className="contents">
                <dt className="text-[length:calc(var(--spacing)*8)] font-medium tracking-[0.16em] text-graphite/75 uppercase">
                  {label}
                </dt>
                <dd className="font-sans text-[length:calc(var(--spacing)*9.5)] text-graphite/85">{project[key]}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-14 flex items-center gap-8 border-t border-rule pt-10 font-sans text-[length:calc(var(--spacing)*9.5)] text-graphite/85">
          Read Story
          <Arrow className="w-13 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:translate-x-5" />
        </div>
      </a>
    </article>
  );
}
