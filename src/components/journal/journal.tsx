"use client";

import { useRef } from "react";
import { Crosshair } from "@/components/paper/crosshair";
import { Stamp } from "@/components/paper/stamp";
import { ENTRIES } from "./data";
import { Book } from "./book";
import { useJournalMotion } from "./motion";

/*
 * "Journal": the writing, set out as a shelf of clothbound notebooks.
 * Design px of a 1578-wide page.
 */

const caps = "text-[length:calc(var(--spacing)*11.5)] leading-[1.85] tracking-[0.2em] uppercase";

export function Journal() {
  const root = useRef<HTMLElement>(null);
  useJournalMotion(root);

  return (
    <section
      ref={root}
      id="journal"
      className="relative z-10 overflow-hidden bg-[#efe8dc] text-graphite [--spacing:calc(100vw/1578)] max-lg:[--spacing:calc(100vw/440)] md:max-lg:[--spacing:calc(100vw/760)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[url(/hero/grain.png)] opacity-40 mix-blend-multiply" />

      <div className="relative mx-auto w-1578 px-34 pt-14 pb-30 max-lg:w-full max-lg:px-22 max-lg:pt-40 max-lg:pb-50">
        {/* heading */}
        <header className="flex items-center max-lg:flex-col max-lg:items-start max-lg:gap-18">
          <h2 data-title className="font-display text-[length:calc(var(--spacing)*150)] leading-[0.95] tracking-[-0.02em] uppercase max-lg:text-[length:calc(var(--spacing)*96)]">
            Journal
          </h2>
          <span data-vrule className="mx-50 h-86 w-px bg-graphite/40 max-lg:hidden" />
          <p data-intro className={caps}>
            Thoughts on design,
            <br />
            technology, and the
            <br />
            pursuit of craft.
          </p>
          <div data-hand className="ml-auto font-hand text-[length:calc(var(--spacing)*17)] leading-[1.35] text-pencil -rotate-6 max-lg:hidden">
            <span data-hand-line className="block">Ideas</span>
            <span data-hand-line className="block pl-4">deserve</span>
            <span data-hand-line className="block pl-8">structure.</span>
            <svg viewBox="0 0 80 14" className="mt-2 h-auto w-[4em] text-pencil/80" aria-hidden>
              <path data-hand-stroke d="M2 11 C 20 7, 44 4, 78 2" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            </svg>
          </div>
          <span data-vrule className="mx-46 h-100 w-px bg-graphite/40 max-lg:hidden" />
          <Stamp
            ring={["Amaan Bhati", "Journal"]}
            center={<span className="font-display text-[length:calc(var(--spacing)*30)]">AB</span>}
            className="mr-40 w-96 max-lg:hidden"
          />
        </header>

        <div className="mt-8 flex max-lg:mt-36 max-lg:block">
          {/* margin column */}
          <aside className="relative w-156 shrink-0 pt-40 max-lg:hidden">
            <span data-margin className="block font-serif text-[length:calc(var(--spacing)*26)] leading-none">&#10035;</span>
            <p data-margin className={`mt-28 w-110 ${caps} text-[length:calc(var(--spacing)*11)] leading-[2.05]`}>
              A collection of ideas, observations, and lessons from the journey.
            </p>
            <span data-margin className="mt-24 block h-px w-40 bg-graphite/40" />
            <div data-margin className="mt-90 flex w-24 flex-col items-center gap-10">
              <span className="h-34 w-px bg-graphite/40" />
              <Crosshair className="w-22 text-graphite/70" />
              <span className="h-34 w-px bg-graphite/40" />
              <span className={`mt-14 rotate-180 ${caps} text-[length:calc(var(--spacing)*10.5)] [writing-mode:vertical-rl]`}>Archive entries</span>
            </div>
          </aside>

          {/* the shelf */}
          <div className="grid flex-1 grid-cols-5 gap-x-20 gap-y-40 pr-40 max-lg:grid-cols-2 max-lg:gap-x-16 max-lg:gap-y-40 max-lg:pr-0 md:max-lg:grid-cols-3">
            {ENTRIES.map((e) => (
              <Book key={e.n} entry={e} />
            ))}
          </div>
        </div>

        {/* colophon */}
        <span data-rule className="mt-50 block h-px bg-graphite/40" />
        <footer className={`grid grid-cols-[auto_1fr_auto_1fr_auto_1.6fr_auto_1fr] items-center gap-x-30 pt-22 ${caps} text-[length:calc(var(--spacing)*10.5)] max-lg:grid-cols-1 max-lg:gap-y-20`}>
          <span data-foot className="font-serif text-[length:calc(var(--spacing)*26)] leading-none normal-case max-lg:hidden">&#10035;</span>
          <p data-foot>
            New entries added
            <br />
            periodically.
          </p>
          <span className="h-44 w-px bg-graphite/30 max-lg:hidden" />
          <p data-foot>
            Subscribe to stay
            <br />
            updated.
          </p>
          <Crosshair className="w-26 text-graphite/70 max-lg:hidden" />
          <figure data-foot className="normal-case tracking-normal">
            <blockquote data-quote className="font-serif text-[length:calc(var(--spacing)*17)] leading-[1.45] italic">
              &ldquo;The best way to predict the future
              <br />
              is to design it.&rdquo;
            </blockquote>
            <figcaption className={`mt-8 flex items-center gap-8 pl-110 ${caps} text-[length:calc(var(--spacing)*9.5)] max-lg:pl-0`}>
              <span className="h-px w-14 bg-graphite/70" /> Buckminster Fuller
            </figcaption>
          </figure>
          <span className="h-44 w-px bg-graphite/30 max-lg:hidden" />
          <p data-foot>
            Keep reading.
            <br />
            Keep learning.
            <br />
            Keep building.
          </p>
        </footer>
      </div>
    </section>
  );
}
