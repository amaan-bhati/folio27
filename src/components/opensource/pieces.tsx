"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GRID_START, PROFILE, WEEKS, level } from "./data";

/* The GitHub profile card and the contribution heatmap. Sizes are design px. */

const GH_MARK =
  "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z";

function Glyph({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={`shrink-0 ${className}`}>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS = {
  menu: "M2 4h12M2 8h12M2 12h12",
  search: "M7 12.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM11 11l3.5 3.5",
  plus: "M8 2v12M2 8h12",
  status: "M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM5.5 9.5s1 1.5 2.5 1.5 2.5-1.5 2.5-1.5M6 6.2v.1M10 6.2v.1",
  link: "M6.5 9.5l3-3M7 4.5l1-1a2.8 2.8 0 0 1 4 4l-1 1M9 11.5l-1 1a2.8 2.8 0 0 1-4-4l1-1",
  joined: "M2.5 3.5h11v10h-11zM2.5 6.5h11M5.5 2v3M10.5 2v3",
};

const meta = "flex items-center gap-10 text-[length:calc(var(--spacing)*10.5)] text-[#9da7b3]";

/** A dark GitHub profile card, built from the real profile data. */
export function ProfileCard() {
  return (
    <a
      href={PROFILE.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${PROFILE.name} on GitHub`}
      className="group block overflow-hidden rounded-[calc(var(--spacing)*3)] bg-[#0d1117] font-sans text-[#e6edf3] shadow-[0_calc(var(--spacing)*10)_calc(var(--spacing)*26)_rgba(20,14,8,0.35)]"
    >
      <div data-gh-bar className="flex items-center gap-22 border-b border-[#30363d] px-22 py-14 text-[#e6edf3]">
        <Glyph d={ICONS.menu} className="w-16" />
        <svg viewBox="0 0 16 16" aria-hidden className="w-28 transition-[rotate] duration-700 group-hover:rotate-[360deg]">
          <path d={GH_MARK} fill="currentColor" />
        </svg>
        <Glyph d={ICONS.search} className="ml-auto w-15" />
        <Glyph d={ICONS.plus} className="w-15" />
      </div>

      <div className="flex gap-18 px-18 pt-20">
        <div data-gh-avatar className="size-104 shrink-0 overflow-hidden rounded-full ring-1 ring-[#30363d]">
          <Image
            src="/opensource/avatar.webp"
            alt={PROFILE.name}
            width={336}
            height={336}
            className="size-full object-cover transition-[scale] duration-700 group-hover:scale-110"
          />
        </div>
        <div className="min-w-0 pt-10">
          <p data-gh-row className="text-[length:calc(var(--spacing)*15)] leading-tight font-semibold">
            {PROFILE.name}
          </p>
          <p data-gh-row className="text-[length:calc(var(--spacing)*12.5)] text-[#9da7b3]">
            {PROFILE.handle}
          </p>
          <p data-gh-row className="mt-10 text-[length:calc(var(--spacing)*10.5)] leading-[1.6] text-[#c9d1d9]">
            {PROFILE.bio}
          </p>
          <ul className="mt-12 flex flex-col gap-7">
            <li data-gh-row className={meta}>
              <Glyph d={ICONS.status} className="w-13" />
              {PROFILE.status}
            </li>
            <li data-gh-row className={meta}>
              <Glyph d={ICONS.link} className="w-13" />
              github.com/{PROFILE.handle}
            </li>
            <li data-gh-row className={meta}>
              <Glyph d={ICONS.joined} className="w-13" />
              {PROFILE.joined}
            </li>
          </ul>
        </div>
      </div>

      <dl className="mt-20 grid grid-cols-3 px-24 pb-20">
        {[
          [PROFILE.followers, "Followers"],
          [PROFILE.following, "Following"],
          [PROFILE.stars, "Total stars"],
        ].map(([n, label]) => (
          <div key={label} data-gh-row className="flex flex-col-reverse">
            <dt className="mt-2 text-[length:calc(var(--spacing)*10.5)] text-[#9da7b3]">{label}</dt>
            <dd className="text-[length:calc(var(--spacing)*16)] font-semibold">{n}</dd>
          </div>
        ))}
      </dl>
    </a>
  );
}

/* ---------------- heatmap ---------------- */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const START = Date.parse(`${GRID_START}T00:00:00Z`);
const DAY = 86_400_000;

const dayOf = (w: number, d: number) => new Date(START + (w * 7 + d) * DAY);
const fmt = (t: Date) => `${MONTHS[t.getUTCMonth()]} ${t.getUTCDate()}, ${t.getUTCFullYear()}`;

/** Fill per level; the inset shadow gives each square a soaked, watercolour edge. */
export const SHADES = ["bg-[#e8dbc2]", "bg-[#dfc291]", "bg-[#cfa266]", "bg-[#ad773f]", "bg-[#5c391c]"];

/** Month captions sit over the week that holds the 1st. */
const monthAt = WEEKS.map((_, w) => {
  for (let d = 0; d < 7; d++) {
    const t = dayOf(w, d);
    if (t.getUTCDate() === 1) return MONTHS[t.getUTCMonth()];
  }
  return "";
});

export function Heatmap() {
  const scroller = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState("Hover a day to read it");

  // On narrow screens the year scrolls sideways: start on the latest weeks.
  useEffect(() => {
    const s = scroller.current;
    if (s) s.scrollLeft = s.scrollWidth;
  }, []);

  return (
    <div>
      <div ref={scroller} data-lenis-prevent className="overflow-x-auto pb-6 [scrollbar-width:none]">
        <div className="w-max">
          <div aria-hidden className="ml-34 grid grid-cols-[repeat(53,calc(var(--spacing)*19))] pb-8">
            {monthAt.map((m, w) => (
              <span key={w} data-month className="text-[length:calc(var(--spacing)*9)] tracking-[0.12em] text-pencil uppercase">
                {m}
              </span>
            ))}
          </div>
          <div className="flex">
            <div aria-hidden className="grid w-34 grid-rows-7 gap-4 text-[length:calc(var(--spacing)*8.5)] text-pencil/80">
              {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => (
                <span key={i} className="leading-[calc(var(--spacing)*15)]">
                  {d}
                </span>
              ))}
            </div>
            <div
              role="img"
              aria-label="Contribution calendar for the last year"
              onPointerOver={(e) => {
                const t = (e.target as HTMLElement).dataset.tip;
                if (t) setTip(t);
              }}
              className="grid grid-flow-col grid-rows-7 gap-4"
            >
              {WEEKS.flatMap((week, w) =>
                week.map((c, d) => {
                  const l = level(c);
                  const when = fmt(dayOf(w, d));
                  return (
                    <span
                      key={`${w}-${d}`}
                      data-cell
                      data-tip={l < 0 ? `${when}: still ahead` : `${c} contribution${c === 1 ? "" : "s"} on ${when}`}
                      className={`size-15 rounded-[calc(var(--spacing)*2.5)] transition-[scale] duration-300 hover:scale-150 ${
                        l < 0
                          ? "border border-dashed border-rule"
                          : `${SHADES[l]} shadow-[inset_0_0_calc(var(--spacing)*2.5)_rgba(70,40,15,0.22)]`
                      }`}
                    />
                  );
                }),
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-18 flex flex-wrap items-center justify-between gap-12 font-serif text-[length:calc(var(--spacing)*12.5)] text-pencil">
        <p data-tip-line aria-live="polite" className="italic">
          {tip}
        </p>
        <div data-legend className="flex items-center gap-8">
          Less
          {SHADES.map((s) => (
            <span key={s} data-legend-cell className={`size-15 rounded-[calc(var(--spacing)*2.5)] ${s}`} />
          ))}
          More
        </div>
      </div>
    </div>
  );
}
