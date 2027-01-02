"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, Flip } from "@/lib/gsap";
import { HandNote } from "@/components/paper/hand-note";
import { Stamp } from "@/components/paper/stamp";
import { ProjectCard } from "./card";
import { FILTERS, PROJECTS, type FilterId } from "./data";
import { useArchiveMotion } from "./motion";

/*
 * "Project Archive": an editorial spread on light paper that slides up over
 * the hero. Sizes are design px of the 1536-wide reference.
 */

function Crosshair({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      <path d="M12 0v8M12 16v8M0 12h8M16 12h8" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

export function Archive() {
  const root = useRef<HTMLElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const [active, setActive] = useState<FilterId>("all");

  useArchiveMotion(root);

  const choose = (id: FilterId) => {
    if (id === active) return;
    flipState.current = Flip.getState("[data-card-slot]", { props: "opacity" });
    setActive(id);
  };

  // re-lay the grid with Flip after a filter change, and slide the tab marker
  useGSAP(
    () => {
      const tab = root.current!.querySelector<HTMLElement>(`[data-tab="${active}"]`)!;
      gsap.to("[data-tab-marker]", {
        x: tab.offsetLeft + tab.offsetWidth / 2,
        duration: flipState.current ? 0.8 : 0,
        ease: "expo.out",
      });

      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      Flip.from(state, {
        duration: 0.9,
        ease: "power3.inOut",
        absolute: true,
        stagger: 0.03,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { autoAlpha: 0, scale: 0.86, y: 40, rotation: () => gsap.utils.random(-5, 5) },
            { autoAlpha: 1, scale: 1, y: 0, rotation: 0, duration: 0.9, ease: "back.out(1.4)", stagger: 0.06 },
          ),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.86, y: 30, duration: 0.45, ease: "power2.in" }),
      });
    },
    { scope: root, dependencies: [active] },
  );

  return (
    <section
      ref={root}
      id="work"
      data-archive
      className="relative z-10 overflow-hidden bg-paper text-graphite shadow-[0_-30px_90px_rgba(0,0,0,0.65)] [--spacing:calc(100vw/1536)] max-lg:[--spacing:calc(100vw/440)] md:max-lg:[--spacing:calc(100vw/760)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[url(/hero/grain.png)] opacity-35 mix-blend-multiply" />

      <div className="relative mx-auto w-1536 px-88 pt-22 pb-130 max-lg:w-full max-lg:px-22 max-lg:pb-90">
        {/* masthead */}
        <header data-mast className="flex items-center justify-between text-[length:calc(var(--spacing)*10)] tracking-[0.2em] uppercase max-lg:text-[length:calc(var(--spacing)*8.5)]">
          <span data-mast-item className="flex items-center gap-8">
            Issue 01 <span className="h-px w-12 bg-current" /> Jan 2027
          </span>
          <span data-mast-item className="font-serif tracking-[0.32em] max-lg:hidden">
            A personal portfolio by <span className="text-umber">Amaan Bhati</span>
          </span>
          <span data-mast-item className="flex items-center gap-8">
            Archive <span className="size-7 rounded-full bg-graphite" />
          </span>
        </header>
        <div data-mast-rule className="mt-12 h-px bg-graphite/70" />

        {/* title */}
        <h2
          data-title
          className="mt-28 text-center font-display text-[length:calc(var(--spacing)*116)] leading-[0.95] font-normal tracking-[-0.01em] uppercase max-lg:mt-50 max-lg:text-[length:calc(var(--spacing)*62)]"
        >
          Project Archive
        </h2>
        <p
          data-sub
          className="mt-22 text-center font-serif text-[length:calc(var(--spacing)*11.5)] tracking-[0.3em] text-graphite/85 uppercase max-lg:text-[length:calc(var(--spacing)*10)] max-lg:tracking-[0.18em]"
        >
          A curated collection of products, experiments and systems.
        </p>

        {/* filters */}
        <nav data-lenis-prevent className="relative mt-30 flex justify-center max-lg:justify-start max-lg:overflow-x-auto max-lg:[scrollbar-width:none]" aria-label="Filter projects">
          <ul className="relative flex items-center">
            {FILTERS.map((f, i) => (
              <li key={f.id} data-tab-item className="flex items-center">
                {i > 0 && <span className="h-26 w-px bg-rule" />}
                <button
                  type="button"
                  data-tab={f.id}
                  onClick={() => choose(f.id)}
                  aria-pressed={active === f.id}
                  className={`cursor-pointer px-38 py-8 text-[length:calc(var(--spacing)*10.5)] tracking-[0.2em] whitespace-nowrap uppercase transition-colors duration-300 max-lg:px-20 ${
                    active === f.id ? "font-semibold text-graphite" : "text-graphite/70 hover:text-graphite"
                  }`}
                >
                  {f.label}
                </button>
              </li>
            ))}
            <span
              data-tab-marker
              className="absolute -bottom-4 left-0 h-3 w-68 -translate-x-1/2 bg-umber"
            />
          </ul>
        </nav>

        {/* margin furniture */}
        <HandNote
          lines={["Building", "systems that", "outlast", "trends."]}
          className="absolute top-86 left-96 -rotate-8 text-[length:calc(var(--spacing)*15)] leading-[1.35] max-lg:hidden"
        />
        <Stamp
          ring={["Project Archive", "Curated Work"]}
          center={
            <span className="text-[length:calc(var(--spacing)*19)]">
              AP
              <br />
              20
              <br />
              27
            </span>
          }
          className="absolute top-78 right-86 w-106 max-lg:hidden"
        />
        <div data-side data-speed="0.25" className="absolute top-260 left-84 flex flex-col items-center gap-40 max-lg:hidden">
          <span className="rotate-180 text-[length:calc(var(--spacing)*10)] tracking-[0.28em] uppercase [writing-mode:vertical-rl]">
            Selected Works
          </span>
          <Crosshair className="w-22 text-graphite/70" />
          <span className="mt-110 rotate-180 text-[length:calc(var(--spacing)*10)] tracking-[0.28em] uppercase [writing-mode:vertical-rl]">
            Built with intent.
          </span>
        </div>
        <HandNote
          lines={["More to", "come.", "Always", "building."]}
          className="absolute top-310 right-46 -rotate-8 text-[length:calc(var(--spacing)*15)] leading-[1.4] max-lg:hidden"
        />
        <HandNote
          lines={["Curate", "Relentlessly."]}
          className="absolute bottom-120 left-60 -rotate-12 text-[length:calc(var(--spacing)*15)] leading-[1.3] max-lg:hidden"
        />

        {/* the stack of projects */}
        <div data-grid className="mx-80 mt-28 grid grid-cols-3 gap-x-6 gap-y-18 max-lg:mx-0 max-lg:mt-40 max-lg:grid-cols-1 max-lg:gap-y-40 md:max-lg:grid-cols-2 md:max-lg:gap-x-24">
          {PROJECTS.map((p, i) => (
            <div
              key={p.slug}
              data-card-slot
              className={active === "all" || p.tags.includes(active) ? "" : "hidden"}
            >
              <ProjectCard project={p} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
