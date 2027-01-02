"use client";

import { useRef } from "react";
import { HandNote } from "@/components/paper/hand-note";
import { Stamp } from "@/components/paper/stamp";
import { ENTRIES, PHOTOS, STATS } from "./data";
import { EntryBlock, PaperClip, PencilArrow, Pin, Print, Tape } from "./pieces";
import { useCommunityMotion } from "./motion";

/*
 * "Building Communities": a newspaper-style spread of chapters, prints and
 * margin notes. Everything is placed in design px of the 1716x1100 reference.
 */

const MOBILE_PRINT = "max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full max-lg:rotate-0 md:max-lg:mx-0";

// every hairline rule on the spread
const RULES = [
  "top-35 left-937 h-380 w-px",
  "top-425 left-20 h-px w-1635",
  "top-440 left-475 h-300 w-px",
  "top-440 left-937 h-300 w-px",
  "top-440 left-1475 h-300 w-px",
  "top-745 left-15 h-px w-1675",
  "top-760 left-420 h-240 w-px",
  "top-760 left-850 h-240 w-px",
  "top-775 left-1560 h-215 w-px",
  "top-1030 left-15 h-px w-1685",
];

const note = "absolute text-[length:calc(var(--spacing)*15)] leading-[1.4] max-lg:hidden";

export function Community() {
  const root = useRef<HTMLElement>(null);
  useCommunityMotion(root);
  const [mlsa, keploy, gdsc, oss, hack, devcom, mentor, talks] = ENTRIES;

  return (
    <section
      ref={root}
      id="community"
      className="relative z-10 overflow-hidden bg-paper text-graphite [--spacing:calc(100vw/1716)] max-lg:[--spacing:calc(100vw/440)] md:max-lg:[--spacing:calc(100vw/760)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[url(/hero/grain.png)] opacity-35 mix-blend-multiply" />

      <div className="relative mx-auto h-1120 w-1716 max-lg:flex max-lg:h-auto max-lg:w-full max-lg:flex-col max-lg:gap-56 max-lg:px-22 max-lg:pt-40 max-lg:pb-90 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-center md:max-lg:gap-x-40 md:max-lg:gap-y-56">
        {RULES.map((r) => (
          <span key={r} data-rule={r.includes("h-px") ? "x" : "y"} aria-hidden className={`absolute bg-graphite/25 max-lg:hidden ${r}`} />
        ))}

        {/* ---------- opening ---------- */}
        <h2 data-title className="absolute top-8 left-22 md:max-lg:col-span-2 font-display text-[length:calc(var(--spacing)*74)] leading-[1] tracking-[-0.025em] uppercase max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:text-[length:calc(var(--spacing)*50)]">
          <span className="block">Building</span>
          <span className="block">Communities</span>
        </h2>
        <div className="absolute top-225 left-22 w-190 md:max-lg:col-span-2 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full">
          <p data-lede className="font-sans text-[length:calc(var(--spacing)*13.5)] leading-[1.58] text-graphite/90">
            Technology grows when people come together. Every workshop, every conversation, every late-night call has
            helped shape a stronger, more inclusive developer ecosystem.
          </p>
          <span className="mt-14 block h-px w-36 bg-graphite/50" />
        </div>
        <HandNote lines={["Communities", "are the", "compilers of", "change."]} className={`${note} top-276 left-278 -rotate-6`} />

        <Print photo={PHOTOS.speaking} className={`top-42 left-565 w-340 -rotate-1 ${MOBILE_PRINT}`}>
          <Tape className="-top-10 left-1/2 -translate-x-1/2 rotate-[-2deg]" />
        </Print>
        <Print photo={PHOTOS.group} className="top-233 left-472 w-240 rotate-[0.6deg] max-lg:hidden">
          <PaperClip className="-top-14 left-44 rotate-[6deg]" />
        </Print>
        <HandNote lines={["From", "rooms like", "these."]} flourish={false} className={`${note} top-318 left-818 -rotate-6 text-[length:calc(var(--spacing)*13)]`} />
        <PencilArrow d="M8 52 C 30 46, 44 30, 46 6 M38 14 L46 6 L52 15" className="top-282 left-868 w-38 max-lg:hidden" />

        {/* ---------- 01 + 02 ---------- */}
        <EntryBlock entry={mlsa} />
        <Print photo={PHOTOS.mlsa} className={`top-55 left-1197 w-186 rotate-[1.5deg] ${MOBILE_PRINT}`}>
          <Tape className="-top-10 left-1/2 -translate-x-1/2 rotate-[3deg]" />
        </Print>
        <PencilArrow d="M4 20 C 14 34, 34 38, 54 26 M46 22 L54 26 L48 33" className="top-352 left-1318 w-50 max-lg:hidden" />
        <EntryBlock entry={keploy} />
        <HandNote lines={["People", "Purpose", "Progress."]} className={`${note} top-14 left-1498 -rotate-6`} />
        <Stamp
          ring={["Community", "Impact"]}
          center={<span className="font-signature text-[length:calc(var(--spacing)*34)]">AB</span>}
          className="absolute top-10 left-1598 w-98 max-lg:hidden"
        />

        {/* ---------- 03 ---------- */}
        <EntryBlock entry={gdsc} />
        <Print photo={PHOTOS.gdsc} className={`top-456 left-238 w-200 rotate-[1.5deg] ${MOBILE_PRINT}`} />
        <div data-scrap className="absolute top-615 left-203 w-155 -rotate-2 border border-rule bg-[#f3efe6] px-16 pt-22 pb-14 font-hand text-[length:calc(var(--spacing)*12.5)] leading-[1.55] text-pencil shadow-[0_4px_10px_rgba(40,30,20,0.18)] max-lg:hidden">
          <Pin className="-top-5 left-1/2 -translate-x-1/2" />
          Late nights.
          <br />
          Real conversations.
          <br />
          Stronger together.
        </div>

        {/* ---------- 04 ---------- */}
        <EntryBlock entry={oss} />
        <Print photo={PHOTOS.oss} className={`top-473 left-752 w-160 -rotate-1 ${MOBILE_PRINT}`}>
          <Tape className="-top-8 -right-14 w-60 rotate-[20deg]" />
        </Print>
        <div data-scrap className="absolute top-603 left-725 w-158 rotate-[1deg] border border-rule bg-[#f6f3ec] bg-[linear-gradient(#e2dccf_1px,transparent_1px),linear-gradient(90deg,#e2dccf_1px,transparent_1px)] bg-size-[calc(var(--spacing)*12)_calc(var(--spacing)*12)] px-14 pt-24 pb-12 font-hand text-[length:calc(var(--spacing)*12)] leading-[1.65] text-pencil shadow-[0_4px_10px_rgba(40,30,20,0.18)] max-lg:hidden">
          <PaperClip className="-top-22 left-64" />
          {["Issues solved", "PRs merged", "Docs improved", "Community helped"].map((t) => (
            <span key={t} className="block">
              <span className="mr-6">&bull;</span>
              {t}
            </span>
          ))}
        </div>
        <PencilArrow d="M30 4 V56 M24 12 L30 4 L36 12 M24 48 L30 56 L36 48" className="top-655 left-884 w-30 max-lg:hidden" />

        {/* ---------- 05 + 06 ---------- */}
        <EntryBlock entry={hack} />
        <Print photo={PHOTOS.hackathon} className={`top-448 left-1168 w-195 -rotate-[1.5deg] ${MOBILE_PRINT}`} />
        <div data-scrap className="absolute top-448 left-1348 w-78 rotate-[3deg] border border-rule bg-[#f4f0e7] px-10 pt-14 pb-10 font-hand text-[length:calc(var(--spacing)*12)] leading-[1.6] text-pencil shadow-[0_4px_10px_rgba(40,30,20,0.18)] max-lg:hidden">
          <span aria-hidden className="absolute inset-x-0 -top-4 h-8 bg-[radial-gradient(circle,#ebe5da_2.5px,transparent_3px)] bg-size-[calc(var(--spacing)*9)_calc(var(--spacing)*8)]" />
          Build.
          <br />
          Break.
          <br />
          Learn.
          <br />
          Repeat.
        </div>
        <PencilArrow d="M40 4 C 46 22, 40 40, 14 50 M22 44 L14 50 L23 55" className="top-570 left-1366 w-40 max-lg:hidden" />
        <EntryBlock entry={devcom} />

        {/* ---------- 07 + 08 ---------- */}
        <Print photo={PHOTOS.circle} className={`top-770 left-14 w-318 -rotate-[0.6deg] ${MOBILE_PRINT}`} />
        <HandNote lines={["Mentorship", "multiplies", "potential."]} flourish={false} className={`${note} top-782 left-350 -rotate-6 text-[length:calc(var(--spacing)*13)]`} />
        <PencilArrow d="M56 10 C 40 14, 26 22, 8 36 M18 36 L8 36 L12 26" className="top-850 left-340 w-46 max-lg:hidden" />
        <EntryBlock entry={mentor} />
        <Print photo={PHOTOS.pair} className={`top-790 left-640 w-192 rotate-1 ${MOBILE_PRINT}`}>
          <Tape className="-top-10 left-1/2 w-64 -translate-x-1/2 -rotate-2" />
        </Print>
        <EntryBlock entry={talks} />
        <Print photo={PHOTOS.stage} frame className={`top-758 left-1060 w-215 -rotate-[1.5deg] ${MOBILE_PRINT}`} />

        {/* ---------- closing words ---------- */}
        <blockquote data-quote className="absolute top-772 left-1330 w-210 md:max-lg:col-span-2 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full">
          <span aria-hidden className="block font-serif text-[length:calc(var(--spacing)*72)] leading-[0.7]">
            &ldquo;
          </span>
          <p className="mt-10 font-serif text-[length:calc(var(--spacing)*13.5)] leading-[1.55]">
            Communities don&apos;t just support you, they shape you. Everything I&apos;ve built is because of people who
            believed, collaborated and showed up.
          </p>
          <span data-sign className="mt-6 ml-100 block font-signature text-[length:calc(var(--spacing)*42)] leading-none">
            Amaan
          </span>
        </blockquote>
        <HandNote
          lines={["Grateful", "for every", "person who", "became a", "part of the", "journey."]}
          flourish={false}
          className={`${note} top-812 left-1604 -rotate-6 text-[length:calc(var(--spacing)*13)]`}
        />

        {/* ---------- over the years ---------- */}
        <div data-stats className="absolute top-1046 left-16 md:max-lg:col-span-2 flex w-1684 items-start font-sans max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full max-lg:flex-wrap max-lg:gap-y-24">
          <span className="w-136 pt-4 text-[length:calc(var(--spacing)*8.5)] tracking-[0.14em] uppercase max-lg:w-full">
            Over the years
          </span>
          {STATS.map((s) => (
            <div key={s.label} className="w-170 border-l border-graphite/25 pl-20 first-of-type:border-l-0 max-lg:w-1/2 max-lg:border-l-0 max-lg:pl-0">
              <p className="font-serif text-[length:calc(var(--spacing)*21)] leading-none">
                <span data-count={s.value}>{s.value}</span>
                {s.suffix}
              </p>
              <p className="mt-8 text-[length:calc(var(--spacing)*8.5)] tracking-[0.12em] uppercase">{s.label}</p>
            </div>
          ))}
          <span aria-hidden className="mx-60 font-serif text-[length:calc(var(--spacing)*34)] leading-none max-lg:hidden">
            &#10035;
          </span>
          <p className="w-300 border-l border-graphite/25 pl-36 text-[length:calc(var(--spacing)*8.5)] leading-[1.6] tracking-[0.12em] uppercase max-lg:hidden">
            We build today
            <br />
            so others can
            <br />
            build tomorrow.
          </p>
          <p className="ml-auto border-l border-graphite/25 pl-70 text-[length:calc(var(--spacing)*8.5)] leading-[1.6] tracking-[0.12em] uppercase max-lg:hidden">
            Community isn&apos;t
            <br />a chapter. It is
            <br />
            the foundation.
          </p>
        </div>
      </div>
    </section>
  );
}
