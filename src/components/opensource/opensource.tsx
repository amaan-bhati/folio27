"use client";

import { useRef } from "react";
import { HandNote } from "@/components/paper/hand-note";
import { Stamp } from "@/components/paper/stamp";
import { PaperClip, Tape } from "@/components/community/pieces";
import { STATS } from "./data";
import { Heatmap, ProfileCard } from "./pieces";
import { useOpenSourceMotion } from "./motion";

/*
 * "Open Source": a record card with the live GitHub profile pinned to it on
 * the left, the year's contribution calendar and the running totals on the
 * right. Design px of a 1693-wide page.
 */

const tiny = "text-[length:calc(var(--spacing)*9)] tracking-[0.2em] uppercase";

export function OpenSource() {
  const root = useRef<HTMLElement>(null);
  useOpenSourceMotion(root);

  return (
    <section
      ref={root}
      id="opensource"
      className="relative z-10 overflow-hidden bg-cream text-graphite [--spacing:calc(100vw/1693)] max-lg:[--spacing:calc(100vw/440)] md:max-lg:[--spacing:calc(100vw/760)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[url(/hero/grain.png)] opacity-40 mix-blend-multiply" />

      <div className="relative mx-auto flex w-1693 max-lg:w-full max-lg:flex-col">
        {/* ---------- the record card ---------- */}
        <aside className="relative w-502 shrink-0 px-70 pt-70 pb-64 max-lg:w-full max-lg:px-22 max-lg:pt-56 max-lg:pb-24 md:max-lg:grid md:max-lg:grid-cols-[1fr_calc(var(--spacing)*400)] md:max-lg:gap-x-30">
          <span data-os-vrule className="absolute top-0 right-0 h-full w-px bg-graphite/25 max-lg:hidden" />

          <h2 data-title className="font-serif text-[length:calc(var(--spacing)*66)] leading-[0.98] tracking-[0.03em] uppercase max-lg:text-[length:calc(var(--spacing)*56)]">
            Open
            <br />
            Source
          </h2>
          <p data-os-sub className={`mt-14 ${tiny} text-[length:calc(var(--spacing)*12.5)] leading-[1.7] tracking-[0.34em]`}>
            A record of building
            <br />
            in public.
          </p>

          <div data-os-drop className="relative mt-24 -ml-32 w-432 max-lg:mx-auto max-lg:mt-36 max-lg:w-full max-lg:max-w-420 md:max-lg:col-start-2 md:max-lg:row-span-3 md:max-lg:row-start-1 md:max-lg:mt-10">
            <div
              data-os-tilt
              className="relative -rotate-[0.6deg] border border-[#d6c8ad] bg-[#eadfc9] px-32 pt-30 pb-28 shadow-[0_calc(var(--spacing)*16)_calc(var(--spacing)*30)_rgba(50,34,18,0.28)] max-lg:px-18"
            >
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-[url(/hero/grain.png)] opacity-50 mix-blend-multiply" />
              <PaperClip className="-top-18 left-28 z-10" />
              <Tape className="top-250 -right-44 z-10 rotate-[84deg]" />

              <div data-os-screen className="relative">
                <ProfileCard />
              </div>

              <HandNote
                lines={["Code is my", "contribution."]}
                className="mt-26 ml-22 -rotate-6 text-[length:calc(var(--spacing)*23)] leading-[1.3]"
              />

              <div className="relative mt-18 flex items-end justify-between gap-12">
                <div data-os-catalog className="flex rotate-[-0.6deg] border border-[#cdbfa4] bg-[#efe6d3] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
                  <div className="px-16 py-12 max-md:px-12">
                    <p className={`${tiny} text-[length:calc(var(--spacing)*7.5)]`}>Catalog no.</p>
                    <p className="mt-6 font-serif text-[length:calc(var(--spacing)*16)] whitespace-nowrap text-[#8e2f22]">OS-2027-001</p>
                  </div>
                  <span className="my-10 w-px bg-graphite/30" />
                  <div className="px-16 py-12 max-md:px-12">
                    <p className={`${tiny} text-[length:calc(var(--spacing)*7.5)]`}>Archived on</p>
                    <p className="mt-6 font-serif text-[length:calc(var(--spacing)*16)] whitespace-nowrap">02 Jan 2027</p>
                  </div>
                </div>
                <Stamp
                  ring={["Open source", "For everyone"]}
                  center={<span className="font-sans text-[length:calc(var(--spacing)*22)] font-light">&lt;/&gt;</span>}
                  tone="text-[#9b3426]/85"
                  className="-mr-14 -mb-10 w-104 shrink-0 -rotate-12 max-md:w-84"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* ---------- activity ---------- */}
        <div className="min-w-0 flex-1 px-70 pt-185 pb-72 max-lg:px-22 max-lg:pt-24">
          <h3 data-os-kicker className={`${tiny} w-max text-[length:calc(var(--spacing)*13)] tracking-[0.28em]`}>
            Contribution activity
            <span data-os-kick-rule className="mt-10 block h-px bg-graphite/60" />
          </h3>

          <div className="mt-48 max-lg:mt-28">
            <Heatmap />
          </div>

          <span data-os-rule className="mt-44 block h-px bg-graphite/30 lg:-mr-30" />

          <dl className="mt-44 grid grid-cols-8 max-lg:mt-8 max-lg:grid-cols-2 md:max-lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                data-stat
                className={`group relative flex flex-col items-center px-8 text-center max-lg:border-b max-lg:border-graphite/20 max-lg:py-22 ${
                  i > 0 ? "lg:border-l lg:border-graphite/35" : ""
                }`}
              >
                <span aria-hidden className="font-serif text-[length:calc(var(--spacing)*17)] text-umber transition-[rotate] duration-700 group-hover:rotate-180">
                  &#10035;
                </span>
                <dt className={`mt-10 min-h-40 max-w-130 ${tiny} text-[length:calc(var(--spacing)*10)] leading-[1.9] tracking-[0.16em]`}>
                  {s.label}
                </dt>
                <dd className="order-last mt-22 text-[length:calc(var(--spacing)*9.5)] tracking-[0.16em] text-pencil uppercase">
                  {s.note}
                </dd>
                <dd
                  data-count={s.value}
                  className="mt-26 font-serif text-[length:calc(var(--spacing)*42)] leading-none tabular-nums transition-[translate] duration-500 group-hover:-translate-y-6 max-lg:text-[length:calc(var(--spacing)*40)]"
                >
                  {s.value.toLocaleString("en-US")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
