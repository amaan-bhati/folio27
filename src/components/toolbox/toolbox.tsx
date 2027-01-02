"use client";

import Image from "next/image";
import { useRef } from "react";
import { Masthead } from "@/components/paper/masthead";
import { Stamp } from "@/components/paper/stamp";
import { ROWS, TOOLS, type Tool } from "./data";
import { useToolboxMotion } from "./motion";

/*
 * "Toolbox": a specimen catalogue. Each tool is an index card; the cards
 * are laid in three slightly crooked rows. Design px of a 1536-wide page.
 */

const tiny = "text-[length:calc(var(--spacing)*8.5)] tracking-[0.16em] uppercase";
const aside = "text-[length:calc(var(--spacing)*10)] leading-[1.85] tracking-[0.16em] uppercase";

function Crosshair({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      <path d="M12 0v8M12 16v8M0 12h8M16 12h8" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

function Specimen({ tool, tilt }: { tool: Tool; tilt: string }) {
  return (
    <article data-tool className={`group relative w-292 ${tilt} max-lg:w-full max-lg:rotate-0`}>
      <span aria-hidden className="absolute inset-0 translate-x-4 translate-y-5 rotate-[1.2deg] border border-rule/70 bg-[#ece6db] transition-[translate,rotate] duration-700 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:translate-x-8 group-hover:translate-y-9 group-hover:rotate-[2.5deg]" />
      <div data-tool-face className="relative border border-rule bg-sheet px-24 pt-20 pb-14 shadow-[0_calc(var(--spacing)*3)_calc(var(--spacing)*10)_rgba(40,30,20,0.14)] transition-[translate,rotate,box-shadow] duration-700 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:-translate-y-10 group-hover:-rotate-[0.8deg] group-hover:shadow-[0_calc(var(--spacing)*24)_calc(var(--spacing)*34)_rgba(40,30,20,0.22)]">
        <p className={`flex gap-18 ${tiny} text-[length:calc(var(--spacing)*7.5)] text-graphite/80`}>
          <span>{tool.code}</span>
          <span>{"//"}</span>
          <span>{tool.kind}</span>
        </p>
        <div className="mt-10 flex items-end justify-between border-b border-graphite/60 pb-8">
          <h3 className="font-serif text-[length:calc(var(--spacing)*29)] leading-none tracking-[-0.01em]">{tool.name}</h3>
          <span data-tool-icon className="mb-4 block">
            <Image
              src={tool.icon}
              alt=""
              width={200}
              height={200}
              className={`h-auto ${tool.iconW} transition-transform duration-700 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:scale-115 group-hover:-rotate-12`}
            />
          </span>
        </div>
        <p className="mt-14 min-h-52 font-serif text-[length:calc(var(--spacing)*11)] leading-[1.6] text-graphite/90">
          {tool.blurb}
        </p>
        <div className="mt-12 grid grid-cols-2 border-t border-b border-graphite/40">
          <div className="border-r border-graphite/40 py-10">
            <p className={`${tiny} text-[length:calc(var(--spacing)*7.5)]`}>First used</p>
            <p className="mt-6 font-sans text-[length:calc(var(--spacing)*10.5)]">{tool.since}</p>
          </div>
          <div className="py-10 pl-18">
            <p className={`${tiny} text-[length:calc(var(--spacing)*7.5)]`}>Experience</p>
            <p className="mt-8 flex gap-5" aria-label={`${tool.level} out of 5`}>
              {Array.from({ length: 5 }, (_, i) => (
                <span
                  key={i}
                  data-dot={i < tool.level ? "on" : "off"}
                  className={`size-6 rounded-full border border-graphite ${i < tool.level ? "bg-graphite" : ""}`}
                />
              ))}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Toolbox() {
  const root = useRef<HTMLElement>(null);
  useToolboxMotion(root);

  return (
    <section
      ref={root}
      id="toolbox"
      className="relative z-10 overflow-hidden bg-paper text-graphite [--spacing:calc(100vw/1536)] max-lg:[--spacing:calc(100vw/440)] md:max-lg:[--spacing:calc(100vw/760)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[url(/hero/grain.png)] opacity-35 mix-blend-multiply" />

      <div className="relative mx-auto w-1536 px-66 pt-24 pb-40 max-lg:w-full max-lg:px-22">
        <Masthead page="Page 07" />

        {/* title block */}
        <div className="mt-26 flex items-center max-lg:flex-col max-lg:items-start max-lg:gap-20">
          <h2 data-title className="font-display text-[length:calc(var(--spacing)*140)] leading-[0.9] font-normal tracking-[-0.02em] uppercase max-lg:text-[length:calc(var(--spacing)*84)]">
            Toolbox
          </h2>
          <span data-vrule className="mx-50 h-62 w-px bg-graphite/60 max-lg:hidden" />
          <p data-intro className={`${aside} text-[length:calc(var(--spacing)*11)] tracking-[0.22em]`}>
            A collection of technologies, tools,
            <br />
            and frameworks in my craft.
          </p>
          <span data-vrule className="mr-32 ml-auto h-92 w-px bg-graphite/60 max-lg:hidden" />
          <div data-intro className="font-serif text-[length:calc(var(--spacing)*11.5)] leading-[1.75] max-lg:hidden">
            <p className={`${tiny} mb-6`}>Note.</p>
            Always learning.
            <br />
            Always building.
          </div>
          <Stamp
            ring={["Toolbox", "Specimen"]}
            center={<span className="font-signature text-[length:calc(var(--spacing)*26)]">AB</span>}
            className="ml-96 w-82 max-lg:hidden"
          />
        </div>

        {/* margins */}
        <div className="absolute top-230 left-66 w-110 max-lg:hidden">
          <span className="font-serif text-[length:calc(var(--spacing)*22)] text-umber">&#10033;</span>
          <p data-aside className={`mt-10 ${aside}`}>Tools are just extensions of curiosity.</p>
          <span className="mt-12 block h-px w-48 bg-graphite/50" />
        </div>
        <div className="absolute top-470 left-44 flex flex-col items-center gap-14 max-lg:hidden">
          <span className="h-24 w-px bg-graphite/40" />
          <Crosshair className="w-20 text-graphite/70" />
          <span className="h-24 w-px bg-graphite/40" />
          <span className={`mt-14 rotate-180 ${tiny} [writing-mode:vertical-rl]`}>Specimen archive</span>
        </div>
        <div className="absolute top-745 left-66 w-110 max-lg:hidden">
          <p data-aside className={aside}>Catalog of core technologies I work with daily.</p>
          <span className="mt-10 block h-px w-48 bg-graphite/50" />
          <p data-aside className={`mt-22 ${aside}`}>Curated through experience.</p>
          <span className="mt-10 block h-px w-48 bg-graphite/50" />
        </div>
        <div className="absolute top-480 right-30 w-100 text-right max-lg:hidden">
          <p data-aside className={aside}>The right tool makes the complex elegant.</p>
          <span className="mt-10 ml-auto block h-px w-48 bg-graphite/50" />
        </div>

        {/* the catalogue */}
        <div className="mt-36 flex flex-col max-lg:mt-40 max-lg:gap-24">
          {TOOLS.map((row, r) => (
            <div key={r} data-tool-row className={`flex gap-14 ${ROWS[r].offset} ${r > 0 ? "-mt-6" : ""} max-lg:ml-0 max-lg:mt-0 max-lg:flex-col max-lg:gap-24 md:max-lg:grid md:max-lg:grid-cols-2`}>
              {row.map((t, i) => (
                <Specimen key={t.name} tool={t} tilt={ROWS[r].tilt[i]} />
              ))}
            </div>
          ))}
        </div>

        {/* colophon */}
        <div data-colophon className={`mt-30 flex items-center border-graphite/30 ${aside} text-[length:calc(var(--spacing)*9.5)] max-lg:flex-col max-lg:items-start max-lg:gap-18`}>
          <p className="pr-46">
            Tools evolve.
            <br />
            Foundations remain.
            <br />
            Curiosity leads.
          </p>
          <span className="h-58 w-px bg-graphite/30 max-lg:hidden" />
          <Crosshair className="mx-46 w-22 text-graphite/70 max-lg:hidden" />
          <div className="border border-graphite/50 px-20 py-6 text-center leading-[2.2]">
            Archive reference
            <span className="block border-t border-graphite/40">TBX / 01 / 2027</span>
          </div>
          <p className="px-78">
            This collection is dynamic.
            <br />
            Always growing.
          </p>
          <span className="h-58 w-px bg-graphite/30 max-lg:hidden" />
          <p className="px-36">
            Handpicked.
            <br />
            Tested.
            <br />
            Trusted.
          </p>
          <span className="h-58 w-px bg-graphite/30 max-lg:hidden" />
          <span data-sign className="px-44 font-signature text-[length:calc(var(--spacing)*44)] leading-[0.9] normal-case tracking-normal">
            Amaan
            <br />
            <span className="ml-40">Bhati</span>
          </span>
          <span className="h-58 w-px bg-graphite/30 max-lg:hidden" />
          <p className="pl-36">
            Building with intent.
            <br />
            Shipping with care.
            <br />
            Learning forever.
          </p>
        </div>
      </div>
    </section>
  );
}
