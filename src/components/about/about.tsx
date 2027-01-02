"use client";

import Image from "next/image";
import { useRef } from "react";
import { Stamp } from "@/components/paper/stamp";
import { useAboutMotion } from "./motion";

/*
 * The front page: a newspaper masthead with Amaan's name set full width,
 * an editorial headline and a framed portrait. Design px of a 1536-wide page.
 */

const NAME = "AMAAN BHATI";
const BLEND = "A BLEND OF LOGIC & CREATIVITY";

function NorthEast({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={`h-auto shrink-0 ${className}`} aria-hidden>
      <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

const small = "text-[length:calc(var(--spacing)*11)] tracking-[0.16em] uppercase";

export function About() {
  const root = useRef<HTMLElement>(null);
  useAboutMotion(root);

  return (
    <section
      ref={root}
      id="about"
      className="relative z-10 overflow-hidden bg-paper text-graphite shadow-[0_-30px_90px_rgba(0,0,0,0.65)] [--spacing:calc(100vw/1536)] max-lg:[--spacing:calc(100vw/440)] md:max-lg:[--spacing:calc(100vw/760)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[url(/hero/grain.png)] opacity-35 mix-blend-multiply" />

      <div className="relative mx-auto w-1536 px-82 pt-28 pb-44 max-lg:w-full max-lg:px-22">
        {/* dateline */}
        <div className={`flex items-center justify-between ${small} max-lg:text-[length:calc(var(--spacing)*8.5)]`}>
          <span data-line-item className="flex items-center gap-8">
            N&ordm; 01 <span className="h-px w-12 bg-current" /> Jan 2027
          </span>
          <span data-line-item className="max-lg:hidden">Digital designer &amp; frontend developer</span>
          <span data-line-item className="flex items-center gap-10">
            Based in India <span className="size-8 rounded-full bg-graphite" />
          </span>
        </div>
        <span data-rule className="mt-12 block h-px bg-graphite/80" />

        {/* the name, set edge to edge */}
        <h2 aria-label="Amaan Bhati" data-name className="flex justify-between overflow-hidden pt-24 pb-12 font-display text-[length:calc(var(--spacing)*196)] leading-[0.9] font-normal max-lg:flex-wrap max-lg:text-[length:calc(var(--spacing)*104)] md:max-lg:flex-nowrap md:max-lg:text-[length:calc(var(--spacing)*98)]">
          {NAME.split("").map((ch, i) => (
            <span key={i} aria-hidden data-name-ch className={ch === " " ? "w-50 max-lg:h-0 max-lg:w-full md:max-lg:w-20" : "inline-block"}>
              {ch === " " ? "" : ch}
            </span>
          ))}
        </h2>

        <span data-rule className="block h-px bg-graphite/80" />
        <div className={`flex items-center justify-between py-12 ${small} text-[length:calc(var(--spacing)*10.5)]`}>
          <span data-line-item className="flex gap-70 max-lg:gap-16">
            <span>Est.</span>
            <span>2022</span>
          </span>
          <nav data-line-item className="flex items-center gap-38 max-lg:gap-12">
            <a href="#work" className="transition-colors hover:text-umber">Work</a>
            <span>/</span>
            <a href="#journal" className="transition-colors hover:text-umber">Words</a>
            <span>/</span>
            <a href="#community" className="transition-colors hover:text-umber">About</a>
          </nav>
        </div>
        <span data-rule className="block h-px bg-graphite/80" />

        <div className="relative mt-60 grid grid-cols-[1fr_auto] max-lg:grid-cols-1 max-lg:gap-y-50 md:max-lg:grid-cols-[1fr_calc(var(--spacing)*300)] md:max-lg:gap-x-36">
          {/* copy */}
          <div className="relative pt-2">
            <p data-kicker className={`flex items-center gap-8 text-umber ${small}`}>
              <span className="h-px w-12 bg-current" /> Hello, I&apos;m <span className="text-graphite/80">Amaan</span>
            </p>
            <h3 data-headline className="mt-18 font-serif text-[length:calc(var(--spacing)*78)] leading-[1.03] tracking-[-0.02em] max-lg:text-[length:calc(var(--spacing)*44)]">
              <span className="block">Designing Digital</span>
              <span className="block">Experiences with</span>
              <span className="block italic">Editorial Soul</span>
            </h3>
            <p data-body className="mt-22 max-w-420 font-sans text-[length:calc(var(--spacing)*17)] leading-[1.35] text-graphite/85">
              I craft thoughtful, user-centered digital experiences that blend aesthetics with functionality. With a strong
              focus on typography, layout, and interaction, I help brands tell their story through design.
            </p>

            <div className="mt-26 flex gap-16">
              <a data-cta href="#work" className={`group relative flex h-50 w-180 items-center justify-center gap-36 overflow-hidden bg-graphite text-paper ${small} tracking-[0.1em]`}>
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-umber transition-transform duration-500 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:scale-y-100" />
                <span className="relative">View work</span>
                <NorthEast className="relative w-11 transition-transform duration-500 group-hover:translate-x-3 group-hover:-translate-y-3" />
              </a>
              <a data-cta href="#community" className={`group relative flex h-50 w-180 items-center justify-center gap-60 overflow-hidden border border-graphite/80 ${small} tracking-[0.1em] transition-colors duration-500 hover:text-paper`}>
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-graphite transition-transform duration-500 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:scale-y-100" />
                <span className="relative">About</span>
                <NorthEast className="relative w-11 transition-transform duration-500 group-hover:translate-x-3 group-hover:-translate-y-3" />
              </a>
            </div>

            <div className="mt-36 flex items-end gap-60 max-lg:hidden">
              <p data-quote className="text-[length:calc(var(--spacing)*10)] leading-[1.65] tracking-[0.12em] uppercase">
                Design
                <br />
                is
                <br />
                thinking
                <br />
                made
                <br />
                visual.
                <span className="ml-70 inline-flex items-center gap-4 text-[length:calc(var(--spacing)*9)]">
                  <span className="h-px w-5 bg-current" /> Saul Bass
                </span>
              </p>
              <span data-sign className="-ml-20 pb-14 font-signature text-[length:calc(var(--spacing)*62)] leading-none">
                Amaan Bhati
              </span>
            </div>
            <a data-freelance href="#connect" className={`absolute right-66 bottom-8 border-b border-graphite pb-6 text-[length:calc(var(--spacing)*10)] tracking-[0.14em] uppercase max-lg:static max-lg:mt-30 max-lg:inline-block`}>
              Available for freelance
            </a>
          </div>

          {/* portrait */}
          <figure data-photo-frame className="relative w-494 border border-graphite/40 p-11 max-lg:w-full">
            <div data-photo className="relative h-584 overflow-hidden bg-[#b9b4ac] max-lg:h-auto max-lg:aspect-[471/584]">
              <div data-photo-img className="absolute -inset-y-30 inset-x-0">
                <Image
                  src="/about/amaan-bw.webp"
                  alt="Portrait of Amaan Bhati"
                  fill
                  sizes="(min-width: 1024px) 32vw, 90vw"
                  className="object-cover object-center grayscale contrast-[1.05]"
                />
              </div>
            </div>
          </figure>

          {/* vertical motto */}
          <div className="absolute top-80 -right-34 flex flex-col items-center gap-2 max-lg:hidden">
            {BLEND.split("").map((ch, i) => (
              <span key={i} data-blend className={`block text-[length:calc(var(--spacing)*10.5)] leading-[1.26] ${ch === "A" && i === 0 ? "text-umber" : ""}`}>
                {ch === " " ? " " : ch}
              </span>
            ))}
            <span data-blend-line className="mt-14 block h-86 w-px bg-graphite/70" />
            <Stamp ring={["Amaan Bhati", "Studio"]} center={<span className="font-signature text-[length:calc(var(--spacing)*18)]">AB</span>} className="mt-24 w-48 text-umber" />
          </div>
        </div>

        {/* footer line */}
        <span data-rule className="mt-24 block h-px bg-graphite/80" />
        <div className={`mt-20 grid grid-cols-3 items-center ${small} text-[length:calc(var(--spacing)*10.5)] max-lg:grid-cols-1 max-lg:gap-y-14`}>
          <span data-line-item>&copy; 2027 Amaan Bhati</span>
          <a data-line-item href="#work" className="flex flex-col items-center gap-6 justify-self-center">
            Scroll to explore
            <span data-scroll-cue className="flex items-center gap-0 text-umber">
              <span className="size-3 rounded-full bg-current" />
              <span className="h-px w-86 bg-current" />
              <svg viewBox="0 0 10 14" className="w-10" aria-hidden>
                <path d="M5 0v12M1 8l4 4 4-4" fill="none" stroke="currentColor" />
              </svg>
              <span className="h-px w-86 bg-current" />
              <span className="size-3 rounded-full bg-current" />
            </span>
          </a>
          <span data-line-item className="justify-self-end max-lg:justify-self-start">
            Let&apos;s create something timeless
          </span>
        </div>
      </div>
    </section>
  );
}
