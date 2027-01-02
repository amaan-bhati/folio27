"use client";

import Image from "next/image";
import { useRef } from "react";
import { STAGE_STATS, TALKS } from "./data";
import { Audience, Fringe, StageNote, TalkCard, Velvet, VELVET } from "./pieces";
import { useSpeakerMotion } from "./motion";

/*
 * "The Speaker": a theatre. The title hangs on the closed front curtain;
 * scrolling down (or pressing "Open the stage") parts the curtains onto a
 * spotlit stage with the talks laid along its edge. Design px of a 1612-wide page.
 */

const tiny = "text-[length:calc(var(--spacing)*11)] tracking-[0.3em] uppercase";

function Stat({ s }: { s: (typeof STAGE_STATS)[number] }) {
  return (
    <div data-stage-stat className="px-40 text-center max-lg:px-10">
      <p className="font-serif text-[length:calc(var(--spacing)*46)] leading-none text-cream tabular-nums">
        <span data-count={s.value}>{s.value}</span>
        {s.suffix}
      </p>
      <p className={`mt-14 ${tiny} text-[length:calc(var(--spacing)*12)] tracking-[0.18em] text-cream/75`}>{s.label}</p>
    </div>
  );
}

export function Speaker() {
  const root = useRef<HTMLElement>(null);
  useSpeakerMotion(root);
  const [a, b, c, d] = STAGE_STATS;

  return (
    <section
      ref={root}
      id="speaker"
      className="relative z-10 overflow-hidden bg-[#0f0a07] text-cream [--spacing:calc(100vw/1612)] max-lg:[--spacing:calc(100vw/440)] md:max-lg:[--spacing:calc(100vw/760)]"
    >
      {/* ---------- front curtain with the title ---------- */}
      <div className="relative h-430 max-lg:h-auto max-lg:pb-56">
        <Velvet data-front-velvet className="absolute -inset-x-20 inset-y-0" />
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_42%_70%_at_50%_42%,rgba(8,5,3,0.9),rgba(8,5,3,0.45)_65%,transparent)]" />

        <div className="relative flex flex-col items-center px-22 pt-30 text-center max-lg:pt-56">
          <p data-front-item className={`${tiny} text-cream/80`}>Behind every build is a story.</p>
          <h2 data-title className="mt-4 font-serif text-[length:calc(var(--spacing)*98)] leading-[1.05] tracking-[0.02em] uppercase max-lg:mt-14 max-lg:text-[length:calc(var(--spacing)*62)]">
            The Speaker
          </h2>
          <span data-front-star aria-hidden className="mt-4 font-serif text-[length:calc(var(--spacing)*20)] text-cream/80">
            &#10035;
          </span>
          <p data-front-item className="mt-10 font-serif text-[length:calc(var(--spacing)*19)] text-cream/90 italic">
            Knowledge becomes meaningful only when it is shared.
          </p>
          <p data-front-item className="mt-14 max-w-460 font-serif text-[length:calc(var(--spacing)*14.5)] leading-[1.6] text-cream/75">
            From intimate meetups to global stages, I speak about technology, open source, developer experience, testing,
            and the future of software. I believe in teaching by doing, mentoring with purpose, and empowering the next
            generation of builders.
          </p>
          <button
            type="button"
            data-open-stage
            className={`group mt-26 flex cursor-pointer items-center gap-14 border border-cream/60 px-50 py-14 ${tiny} text-[length:calc(var(--spacing)*14)] tracking-[0.2em] transition-colors duration-500 hover:bg-cream hover:text-ink`}
          >
            Open the stage
            <span className="transition-[translate] duration-500 group-hover:translate-x-6">&rarr;</span>
          </button>
        </div>

        <StageNote lines={["Every talk", "plants a seed."]} className="top-282 left-0 -rotate-12 max-lg:hidden" />
        <StageNote lines={["Ideas travel.", "Impact stays."]} className="top-286 right-100 -rotate-12 max-lg:hidden" />
      </div>

      <Fringe className="relative z-10 -mt-8" />
      <span aria-hidden className="block h-40 bg-[linear-gradient(#4d3520,#2b1d11_60%,#1a110a)] shadow-[inset_0_calc(var(--spacing)*6)_calc(var(--spacing)*10)_rgba(0,0,0,0.5)]" />

      {/* ---------- the stage ---------- */}
      <div data-stage className="relative pb-24">
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_30%,#3a2a1c,#1a120c_60%,#0f0a07)]" />
        <span
          data-spot
          aria-hidden
          className="absolute top-0 left-1/2 h-480 w-560 -translate-x-1/2 bg-[radial-gradient(ellipse_50%_80%_at_50%_0%,rgba(255,214,150,0.34),rgba(255,214,150,0.08)_60%,transparent_75%)] [clip-path:polygon(38%_0,62%_0,100%_100%,0_100%)]"
        />

        {/* tied-back drapes */}
        <div data-drape className={`absolute top-0 left-0 h-560 w-300 ${VELVET} [clip-path:polygon(0_0,100%_0,72%_38%,34%_72%,22%_100%,0_100%)] max-lg:hidden`}>
          <span className="absolute inset-0 bg-linear-to-r from-black/20 to-black/70" />
        </div>
        <div data-drape className={`absolute top-0 right-0 h-560 w-300 ${VELVET} [clip-path:polygon(0_0,100%_0,100%_100%,78%_100%,66%_72%,28%_38%)] max-lg:hidden`}>
          <span className="absolute inset-0 bg-linear-to-l from-black/20 to-black/70" />
        </div>

        <div data-stage-label className={`relative flex items-center gap-20 pt-14 ${tiny} text-[length:calc(var(--spacing)*12)] text-cream/85`}>
          <span data-stage-rule className="h-px flex-1 bg-cream/20" />
          <span>&#10035; Stage opening &#10035;</span>
          <span data-stage-rule className="h-px flex-1 bg-cream/20" />
        </div>

        <div className="relative mx-auto grid w-1300 grid-cols-[1fr_auto_1fr] items-start max-lg:w-full max-lg:grid-cols-2 max-lg:gap-y-30 max-lg:px-22">
          <div className="mt-100 flex justify-end divide-x divide-cream/25 max-lg:order-2 max-lg:col-span-2 max-lg:mt-0 max-lg:justify-center">
            <Stat s={a} />
            <Stat s={b} />
          </div>
          <div data-speaker-photo className="relative mt-10 w-340 max-lg:order-1 max-lg:col-span-2 max-lg:mx-auto max-lg:w-300">
            <Image src="/speaker/spot.webp" alt="Amaan speaking on stage" width={680} height={560} className="h-auto w-full" />
          </div>
          <div className="mt-100 flex divide-x divide-cream/25 max-lg:order-3 max-lg:col-span-2 max-lg:mt-0 max-lg:justify-center">
            <Stat s={c} />
            <Stat s={d} />
          </div>
        </div>
        <span data-stage-rule className="absolute top-245 right-250 left-250 h-px bg-cream/12 max-lg:hidden" />

        <Audience className="absolute inset-x-0 top-300 h-100 max-lg:hidden" />

        <div className="relative z-10 -mt-50 grid grid-cols-6 gap-14 px-38 max-lg:mt-50 max-lg:grid-cols-1 max-lg:gap-40 max-lg:px-22 md:max-lg:grid-cols-2 md:max-lg:gap-x-24">
          {TALKS.map((t) => (
            <TalkCard key={t.n} talk={t} />
          ))}
        </div>

        {/* the closed curtains, drawn apart by the motion */}
        <div data-curtains aria-hidden className="pointer-events-none invisible absolute inset-0 z-20 flex">
          <Velvet data-curtain="l" className="relative h-full w-1/2 origin-left shadow-[calc(var(--spacing)*20)_0_calc(var(--spacing)*40)_rgba(0,0,0,0.7)]" />
          <Velvet data-curtain="r" className="relative h-full w-1/2 origin-right shadow-[calc(var(--spacing)*-20)_0_calc(var(--spacing)*40)_rgba(0,0,0,0.7)]" />
        </div>
      </div>

      {/* ---------- footer band ---------- */}
      <div className={`relative z-10 grid grid-cols-[1fr_auto_1fr] items-center border-t border-cream/15 px-250 py-14 ${tiny} text-[length:calc(var(--spacing)*10)] leading-[1.7] tracking-[0.2em] text-cream/60 max-lg:grid-cols-1 max-lg:gap-14 max-lg:px-22 max-lg:text-center`}>
        <p data-foot>
          Sharing knowledge.
          <br />
          Creating impact.
        </p>
        <svg viewBox="0 0 120 16" aria-hidden className="w-120 text-cream/50 max-lg:mx-auto">
          <path d="M2 8h44M74 8h44M60 2c-6 0-8 6-14 6 6 0 8 6 14 6 6 0 8-6 14-6-6 0-8-6-14-6z" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <p data-foot className="justify-self-end max-lg:justify-self-center">
          Leaving a mark,
          <br />
          not just a talk.
        </p>
      </div>
    </section>
  );
}
