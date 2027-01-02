"use client";

import Image from "next/image";
import { useRef } from "react";
import { Stamp } from "@/components/paper/stamp";
import { PaperClip, Tape } from "@/components/community/pieces";
import { VOICES, runs, type Voice } from "./data";
import { useVoicesMotion } from "./motion";

/*
 * "Voices from the Journey": kind words in hand-drawn speech bubbles over
 * pencil portraits, pinned across one sheet. Design px of a 1402-wide page.
 */

const tiny = "text-[length:calc(var(--spacing)*9.5)] font-semibold tracking-[0.18em] uppercase";
const reset = "max-lg:static max-lg:w-auto";

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg data-sparkle viewBox="0 0 24 24" aria-hidden className={`absolute text-graphite/70 max-lg:hidden ${className}`}>
      <path d="M12 0 C12.6 8 16 11.4 24 12 C16 12.6 12.6 16 12 24 C11.4 16 8 12.6 0 12 C8 11.4 11.4 8 12 0Z" fill="currentColor" />
    </svg>
  );
}

function Bubble({ v }: { v: Voice }) {
  return (
    <blockquote
      data-bubble
      className={`absolute z-10 ${v.bubble} ${reset} max-lg:w-full transition-[translate,rotate] duration-700 ease-[cubic-bezier(.2,.8,.1,1)] hover:-translate-y-6 hover:-rotate-1`}
    >
      {/* two pencil passes make the outline look drawn */}
      <span aria-hidden className="absolute inset-0 rounded-[calc(var(--spacing)*12)] border-[calc(var(--spacing)*1.6)] border-graphite bg-[#f3ede1]" />
      <span aria-hidden className="absolute inset-0 translate-x-2 -translate-y-1 rotate-[0.8deg] rounded-[calc(var(--spacing)*14)] border border-graphite/55" />
      <svg
        viewBox="0 0 30 36"
        aria-hidden
        className={`absolute top-full -mt-[calc(var(--spacing)*1.8)] w-30 ${v.tail} ${v.flip ? "-scale-x-100" : ""}`}
      >
        <path data-tail d="M2 0 L6 34 L24 0" className="fill-[#f3ede1] stroke-graphite" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
      <p className="relative px-24 py-18 font-sans text-[length:calc(var(--spacing)*12.5)] leading-[1.6] text-graphite max-lg:text-[length:calc(var(--spacing)*14)]">
        {runs(v.quote).map((r, i) =>
          r.mark ? (
            <mark
              key={i}
              data-mark
              className="box-decoration-clone bg-transparent bg-[linear-gradient(transparent_14%,#d8bf89_14%,#d8bf89_88%,transparent_88%)] bg-size-[100%_100%] bg-no-repeat px-2 text-inherit"
            >
              {r.text}
            </mark>
          ) : (
            <span key={i}>{r.text}</span>
          ),
        )}
      </p>
    </blockquote>
  );
}

function VoiceFigure({ v }: { v: Voice }) {
  return (
    <figure className="contents max-lg:flex max-lg:flex-col max-lg:gap-34">
      <Bubble v={v} />
      <div className="contents max-lg:flex max-lg:items-end max-lg:gap-16">
        <div data-voice-photo className={`group absolute ${v.photo} ${reset} max-lg:w-170 max-lg:shrink-0`}>
          <Image
            src={v.portrait}
            alt={v.name ? `Sketch of ${v.name.who}` : "Pencil sketch portrait"}
            width={220}
            height={230}
            className="h-auto w-full mix-blend-multiply mask-t-from-88% mask-r-from-80% mask-b-from-72% mask-l-from-84% transition-[scale,rotate] duration-700 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:scale-105 group-hover:-rotate-2"
          />
        </div>
        {v.name && (
          <figcaption data-voice-name className={`absolute z-10 -ml-8 bg-[#efe8da]/90 px-8 py-6 ${v.name.place} ${reset} max-lg:mb-14 max-lg:ml-0`}>
            <p className={`${tiny} text-[length:calc(var(--spacing)*10.5)] tracking-[0.08em] underline decoration-[#d8bf89] decoration-[calc(var(--spacing)*5)] underline-offset-[calc(var(--spacing)*-2)]`}>
              {v.name.who}
            </p>
            <p className="mt-8 font-sans text-[length:calc(var(--spacing)*11)] leading-[1.6] text-graphite/85">
              {v.name.role}
              <br />
              {v.name.org}
            </p>
          </figcaption>
        )}
      </div>
    </figure>
  );
}

export function Voices() {
  const root = useRef<HTMLElement>(null);
  useVoicesMotion(root);

  return (
    <section
      ref={root}
      id="voices"
      className="relative z-10 overflow-hidden bg-[#efe8da] text-graphite [--spacing:calc(100vw/1402)] max-lg:[--spacing:calc(100vw/440)] md:max-lg:[--spacing:calc(100vw/760)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[url(/hero/grain.png)] opacity-45 mix-blend-multiply" />

      <div className="relative mx-auto h-1122 w-1402 max-lg:flex max-lg:h-auto max-lg:w-full max-lg:flex-col max-lg:gap-48 max-lg:px-22 max-lg:pt-36 max-lg:pb-80 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-40 md:max-lg:gap-y-60">
        {/* masthead */}
        <div className={`absolute top-38 right-52 left-52 ${reset} md:max-lg:col-span-2`}>
          <div className={`flex items-center justify-between ${tiny} text-[length:calc(var(--spacing)*10)]`}>
            <span data-mast-item className="flex items-center gap-20">
              Testimonials <span className="h-px w-40 bg-graphite/70" />
            </span>
            <span data-mast-item className="flex items-center gap-10">
              Collection <span className="h-px w-12 bg-graphite/70" /> 08
            </span>
          </div>
          <span data-mast-rule className="mt-12 block h-px bg-graphite/40" />
        </div>

        {/* title block */}
        <div className={`absolute top-92 left-52 ${reset} md:max-lg:col-span-2`}>
          <h2 data-title className="font-display text-[length:calc(var(--spacing)*78)] leading-[0.95] tracking-[-0.03em] uppercase max-lg:text-[length:calc(var(--spacing)*58)]">
            Voices from
            <br />
            the journey
          </h2>
          <div data-hand className="mt-22 font-hand text-[length:calc(var(--spacing)*17)] leading-[1.6] text-pencil">
            <span data-hand-line className="block">Thoughts, stories and experiences</span>
            <span data-hand-line className="block">from people I&apos;ve had the privilege</span>
            <span data-hand-line className="flex items-center gap-12">
              of building alongside. <span className="h-px w-34 bg-pencil/70" />
            </span>
          </div>
        </div>

        <p data-intro className={`absolute top-124 left-823 w-238 font-sans text-[length:calc(var(--spacing)*12.5)] leading-[1.6] ${reset} md:max-lg:col-span-2`}>
          Over the years, I&apos;ve collaborated with incredible people across different teams, companies and communities.
          Here are a few kind words from them about working together.
        </p>

        {/* archive note ticket */}
        <div data-ticket className="absolute top-126 left-1143 flex w-176 rotate-[-3deg] border border-dashed border-graphite/50 bg-[#f3ede1] p-3 shadow-[0_2px_4px_rgba(0,0,0,0.08)] max-lg:hidden">
          <div className="flex-1 border border-graphite/30 px-14 py-12">
            <p className={`${tiny} text-[length:calc(var(--spacing)*8.5)] text-umber`}>Archive note</p>
            <p className="mt-6 font-hand text-[length:calc(var(--spacing)*14)] leading-[1.5]">
              Grateful for
              <br />
              every connection.
            </p>
          </div>
          <span className={`border-l border-dashed border-graphite/40 px-4 ${tiny} text-[length:calc(var(--spacing)*6.5)] [writing-mode:vertical-rl]`}>
            Amaan Bhati
          </span>
        </div>

        <Stamp
          ring={["Amaan Archive", "Verified"]}
          center={<span className="font-display text-[length:calc(var(--spacing)*20)]">AA</span>}
          tone="text-graphite/60"
          className="absolute top-452 left-1296 w-82 rotate-12 max-lg:hidden"
        />

        <Sparkle className="top-330 left-424 w-26" />
        <Sparkle className="top-268 left-846 w-18 rotate-12" />
        <Sparkle className="top-338 left-1256 w-28" />
        <Sparkle className="top-496 left-540 w-22" />
        <Sparkle className="top-680 left-330 w-20 -rotate-12" />
        <Sparkle className="top-726 left-1052 w-16" />

        {VOICES.map((v, i) => (
          <VoiceFigure key={i} v={v} />
        ))}

        {/* margin ephemera */}
        <Tape className="top-352 left-86 z-20 -rotate-[28deg] max-lg:hidden" />
        <Tape className="top-1006 left-1256 z-20 -rotate-[24deg] max-lg:hidden" />
        <PaperClip className="top-880 left-48 -rotate-[24deg] max-lg:hidden" />

        <div data-hand className="absolute top-526 left-738 -rotate-12 font-hand text-[length:calc(var(--spacing)*12.5)] leading-[1.35] text-pencil max-lg:hidden">
          <span data-hand-line className="block">Great</span>
          <span data-hand-line className="block">collaboration!</span>
        </div>
        <div data-hand className="absolute top-905 left-388 -rotate-12 font-hand text-[length:calc(var(--spacing)*11)] leading-[1.35] text-pencil max-lg:hidden">
          <span data-hand-line className="block">Always</span>
          <span data-hand-line className="block">brings</span>
          <span data-hand-line className="block">energy!</span>
        </div>

        <div data-ticket className="absolute top-1010 left-62 flex items-center gap-10 max-lg:hidden">
          <div className="w-126 border-2 border-double border-graphite/70 px-10 py-8">
            <p className={`${tiny} text-[length:calc(var(--spacing)*9)]`}>T&nbsp;&nbsp;Thank you!</p>
            <p className="mt-4 font-sans text-[length:calc(var(--spacing)*7.5)] leading-[1.45]">
              To everyone who&apos;s been part of this journey.
            </p>
          </div>
          <svg viewBox="0 0 70 40" aria-hidden className="w-70 text-graphite/60">
            <path d="M0 8 q9-6 18 0 t18 0 t18 0 t18 0 M0 20 q9-6 18 0 t18 0 t18 0 t18 0 M0 32 q9-6 18 0 t18 0 t18 0 t18 0" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>

        <div data-hand className="absolute top-1018 left-300 -rotate-6 font-hand text-[length:calc(var(--spacing)*17)] leading-[1.35] text-pencil max-lg:hidden">
          <span data-hand-line className="block">Grateful for</span>
          <span data-hand-line className="block">every step together.</span>
          <svg viewBox="0 0 80 14" className="mt-2 h-auto w-[3.4em] text-pencil/80" aria-hidden>
            <path data-hand-stroke d="M2 11 C 20 7, 44 4, 78 2" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        </div>

        <div data-ticket className={`absolute top-1037 left-1140 w-157 border border-graphite/50 px-14 py-10 ${reset} max-lg:self-start md:max-lg:col-span-2`}>
          <p className={`${tiny} text-[length:calc(var(--spacing)*8)]`}>Collection no.</p>
          <p className="mt-4 flex items-center gap-8 font-hand text-[length:calc(var(--spacing)*16)]">
            2022 <span className="h-px w-14 bg-graphite/70" /> Present
          </p>
        </div>
      </div>
    </section>
  );
}
