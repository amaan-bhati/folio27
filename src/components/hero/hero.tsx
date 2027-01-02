"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP, SplitText } from "@/lib/gsap";
import { Preloader } from "./preloader";
import { Props } from "./props";

const HEADING = ["hey!", "im amaan"];

const SOCIALS = [
  { name: "LinkedIn", href: "#", icon: "/hero/social/linkedin.webp" },
  { name: "X", href: "#", icon: "/hero/social/x.webp" },
  { name: "Instagram", href: "#", icon: "/hero/social/instagram.webp" },
  { name: "GitHub", href: "https://github.com/amaan-bhati", icon: "/hero/social/github.webp" },
];

function Arrow() {
  return (
    <svg viewBox="0 0 28 12" className="h-auto w-27 shrink-0" aria-hidden>
      <path d="M0 6h26.5M21.5 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth={1.3} />
    </svg>
  );
}

/*
 * Every size inside the hero is written in "design pixels" of the 1818x1132
 * reference. The hero redefines Tailwind's --spacing as one design pixel, so
 * w-360 means 360 design px, scaled to fit the viewport.
 */

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);
  const [loading, setLoading] = useState(true);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const el = root.current!;
      const unit = () => el.querySelector<HTMLElement>("[data-stage]")!.offsetWidth / 1818;

      const table = q("[data-table]");
      const heading = q("[data-heading]");
      const rule = q("[data-rule]");
      const paras = q("[data-para]");
      const buttons = q("[data-btn]");
      const arrows = q("[data-btn-arrow]");
      const findLabel = q("[data-find]");
      const findLine = q("[data-find-line]");
      const icons = q("[data-icon]");
      const board = q("[data-board]");
      const boardShadow = q("[data-board-shadow]");
      const grain = q("[data-grain]");
      const pops = q("[data-pop]");

      const mm = gsap.matchMedia();

      mm.add(
        { reduced: "(prefers-reduced-motion: reduce)", ok: "(prefers-reduced-motion: no-preference)" },
        (ctx) => {
          if (ctx.conditions?.reduced) {
            intro.current = gsap.timeline({ paused: true });
            return;
          }

          const u = unit();
          const head = SplitText.create(heading, { type: "lines,chars", mask: "lines" });
          const words = SplitText.create(paras, { type: "words" });

          // ---------- initial states (hidden behind the preloader) ----------
          gsap.set(table, { scale: 1.1, filter: "brightness(0.35) saturate(0.7)" });
          gsap.set(head.chars, { yPercent: 115, rotation: 6, filter: "blur(10px)", transformOrigin: "0% 100%" });
          gsap.set(rule, { scaleX: 0, transformOrigin: "0% 50%" });
          gsap.set(words.words, { autoAlpha: 0, y: 10 * u, filter: "blur(10px)" });
          gsap.set(buttons, { autoAlpha: 0, scale: 0.88, y: 26 * u, filter: "blur(12px)" });
          gsap.set(arrows, { autoAlpha: 0, x: -16 * u });
          gsap.set(findLabel, { autoAlpha: 0, filter: "blur(8px)" });
          gsap.set(findLine, { scaleX: 0, transformOrigin: "0% 50%" });
          gsap.set(icons, { autoAlpha: 0, scale: 0.4, rotation: -24, filter: "blur(8px)" });
          gsap.set(board, {
            autoAlpha: 0,
            y: 90 * u,
            scale: 1.08,
            rotation: 5,
            filter: "blur(16px)",
            transformPerspective: 1400,
          });
          gsap.set(boardShadow, { autoAlpha: 0, scale: 1.12, x: 50 * u, y: 80 * u });
          // props start above the table, tilted, then drop onto it
          gsap.set(pops, {
            autoAlpha: 0,
            scale: 0.5,
            y: -70 * u,
            rotation: () => gsap.utils.random(-22, 22),
            filter: "blur(10px)",
            transformPerspective: 900,
          });

          // ---------- intro: plays while the clouds clear ----------
          const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });

          // the table surfaces from the mist
          tl.to(table, { scale: 1, filter: "brightness(1) saturate(1)", duration: 3.2, ease: "power2.out" }, 0);

          // the board floats in and settles
          tl.to(board, { autoAlpha: 1, y: 0, scale: 1, rotation: 0, filter: "blur(0px)", duration: 2.4 }, 0.35)
            .to(boardShadow, { autoAlpha: 1, scale: 1, x: 16 * u, y: 26 * u, duration: 2.4 }, 0.4);

          // props pop onto the table one after another
          tl.to(
            pops,
            {
              autoAlpha: 1,
              scale: 1,
              y: 0,
              rotation: 0,
              filter: "blur(0px)",
              duration: 1.05,
              ease: "back.out(2.1)",
              stagger: { each: 0.075, from: "start" },
            },
            0.75,
          );

          // heading rises out of its line masks, sharpening as it lands
          tl.to(
            head.chars,
            { yPercent: 0, rotation: 0, filter: "blur(0px)", duration: 1.8, stagger: 0.035 },
            0.45,
          );

          // supporting copy
          tl.to(rule, { scaleX: 1, duration: 1.6 }, 1.0)
            .to(
              words.words,
              { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.3, stagger: 0.012, ease: "power3.out" },
              1.05,
            )
            .to(
              buttons,
              { autoAlpha: 1, scale: 1, y: 0, filter: "blur(0px)", duration: 1.3, stagger: 0.1, ease: "back.out(1.5)" },
              1.55,
            )
            .to(arrows, { autoAlpha: 1, x: 0, duration: 1.2, stagger: 0.1 }, 1.9)
            .to(findLabel, { autoAlpha: 1, filter: "blur(0px)", duration: 1 }, 1.9)
            .to(findLine, { scaleX: 1, duration: 1.6 }, 1.95)
            .to(
              icons,
              { autoAlpha: 1, scale: 1, rotation: 0, filter: "blur(0px)", duration: 1.1, stagger: 0.07, ease: "back.out(2.2)" },
              2.05,
            )
            .add(() => {
              head.revert();
              words.revert();
              gsap.set([...buttons, ...icons, ...board, ...pops], { clearProps: "filter" });
            });

          intro.current = tl;

          // ---------- film grain ----------
          const jitter = gsap
            .timeline({ repeat: -1 })
            .call(() => {
              gsap.set(grain, {
                backgroundPosition: `${gsap.utils.random(0, 200, 1)}px ${gsap.utils.random(0, 200, 1)}px`,
              });
            })
            .to({}, { duration: 0.09 });

          // ---------- 2.5D parallax + lamp on fine pointers ----------
          const fine = window.matchMedia("(pointer: fine)").matches;
          if (!fine) return () => jitter.kill();

          const lamp = el.querySelector<HTMLElement>("[data-lamp]")!;
          const layer = (sel: string, prop: string, dur = 1.2) =>
            gsap.quickTo(q(sel), prop, { duration: dur, ease: "power3.out" });

          const tableX = layer("[data-table-wrap]", "x", 1.6);
          const tableY = layer("[data-table-wrap]", "y", 1.6);
          const textX = layer("[data-copy]", "x");
          const textY = layer("[data-copy]", "y");
          const iconsX = layer("[data-icons]", "x", 0.9);
          const boardRY = layer("[data-board-tilt]", "rotationY");
          const boardRX = layer("[data-board-tilt]", "rotationX");
          const boardX = layer("[data-board-tilt]", "x");
          const boardY = layer("[data-board-tilt]", "y");
          const shadowX = layer("[data-board-shadow-wrap]", "x");
          const shadowY = layer("[data-board-shadow-wrap]", "y");
          gsap.set(q("[data-board-tilt]"), { transformPerspective: 1200 });
          const props = q("[data-par]").map((p) => ({
            x: gsap.quickTo(p, "x", { duration: 1.3, ease: "power3.out" }),
            y: gsap.quickTo(p, "y", { duration: 1.3, ease: "power3.out" }),
            depth: Number((p as HTMLElement).dataset.depth ?? 10),
          }));

          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            const s = unit();
            tableX(-nx * 22 * s);
            tableY(-ny * 16 * s);
            textX(nx * 7 * s);
            textY(ny * 5 * s);
            iconsX(nx * 6 * s);
            boardRY(nx * 9);
            boardRX(-ny * 7);
            boardX(nx * 16 * s);
            boardY(ny * 12 * s);
            shadowX(-nx * 26 * s);
            shadowY(-ny * 20 * s);
            for (const p of props) {
              p.x(nx * p.depth * s);
              p.y(ny * p.depth * 0.75 * s);
            }
            gsap.to(lamp, {
              "--lx": `${(nx + 0.5) * 100}%`,
              "--ly": `${(ny + 0.5) * 100}%`,
              duration: 1.4,
              ease: "power3.out",
              overwrite: "auto",
            });
          };
          window.addEventListener("pointermove", onMove);

          return () => {
            jitter.kill();
            window.removeEventListener("pointermove", onMove);
          };
        },
      );
    },
    { scope: root },
  );

  return (
    <>
      {loading && (
        <Preloader onReveal={() => intro.current?.play()} onDone={() => setLoading(false)} />
      )}

      <section
        ref={root}
        data-hero
        className="relative h-svh min-h-[560px] w-full overflow-hidden bg-ink lg:sticky lg:top-0 [--spacing:min(calc(100vw/1818),calc(100svh/1132))] max-lg:h-auto max-lg:min-h-svh max-lg:[--spacing:calc(100vw/640)] md:max-lg:[--spacing:calc(100vw/980)]"
      >
        {/* ---------- table ---------- */}
        <div data-table-wrap className="absolute -inset-[4%]">
          <div data-table className="absolute inset-0 will-change-transform">
            <Image
              src="/hero/table.webp"
              alt=""
              fill
              preload
              fetchPriority="high"
              sizes="108vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* depth: darker on the copy side, vignette at the edges */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#0a0604]/85 via-[#0a0604]/40 via-40% to-transparent max-lg:bg-linear-to-b max-lg:from-[#0a0604]/80 max-lg:via-[#0a0604]/55" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_62%_42%,transparent_30%,rgba(6,4,2,0.8)_100%)]" />

        {/* warm desk lamp that follows the cursor */}
        <div
          data-lamp
          className="pointer-events-none absolute inset-0 mix-blend-screen [--lx:70%] [--ly:30%] bg-[radial-gradient(circle_at_var(--lx)_var(--ly),rgba(255,206,150,0.11),transparent_42%)]"
        />

        {/* ---------- stage (1818 x 1132 design px) ---------- */}
        <div
          data-stage
          className="absolute top-1/2 left-1/2 h-1132 w-1818 -translate-1/2 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:h-auto max-lg:w-full max-lg:translate-none max-lg:px-44 max-lg:pt-120 max-lg:pb-140"
        >
          {/* copy */}
          <div data-copy className="absolute top-176 left-53 w-520 max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full">
            <h1
              data-heading
              className="font-serif font-normal text-[length:calc(var(--spacing)*118)] leading-[0.95] tracking-[-0.022em] text-cream max-lg:text-[length:calc(var(--spacing)*112)]"
            >
              {HEADING.map((line) => (
                <span key={line} className="block whitespace-nowrap">
                  {line}
                </span>
              ))}
            </h1>

            <div data-rule className="mt-24 h-2.5 w-85 bg-cream/85" />

            <p data-para className={`mt-36 max-w-520 font-serif lg:whitespace-nowrap text-[length:calc(var(--spacing)*22)] leading-[1.56] text-sepia max-lg:text-[length:calc(var(--spacing)*25)]`}>
              I&apos;m a builder at heart. I love turning ideas into impactful <br className="max-lg:hidden" />
              products, collaborating with incredible people, and <br className="max-lg:hidden" />
              contributing to communities that inspire growth.
            </p>
            <p data-para className={`mt-21 max-w-520 font-serif lg:whitespace-nowrap text-[length:calc(var(--spacing)*22)] leading-[1.56] text-sepia max-lg:text-[length:calc(var(--spacing)*25)]`}>
              This space is a reflection of my journey — the work, <br className="max-lg:hidden" />
              the lessons, and the moments that continue to shape <br className="max-lg:hidden" />
              the way I build.
            </p>

            <div className="mt-40 flex flex-col gap-18">
              <a
                data-btn
                href="#work"
                className={`group relative flex h-62 w-360 items-center justify-between overflow-hidden rounded-[calc(var(--spacing)*4)] bg-parchment px-30 text-[length:calc(var(--spacing)*16.5)] font-semibold tracking-[0.12em] text-ink uppercase shadow-[0_calc(var(--spacing)*12)_calc(var(--spacing)*28)_rgba(0,0,0,0.45)] max-lg:h-80 max-lg:w-full max-lg:text-[length:calc(var(--spacing)*19)]`}
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-[#f7eedd] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:scale-x-100" />
                <span className="relative">Explore my work</span>
                <span data-btn-arrow className="relative transition-transform duration-500 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:translate-x-6">
                  <Arrow />
                </span>
              </a>
              <a
                data-btn
                href="#connect"
                className={`group relative flex h-62 w-360 items-center justify-between overflow-hidden rounded-[calc(var(--spacing)*4)] border border-parchment/60 px-30 text-[length:calc(var(--spacing)*16.5)] font-semibold tracking-[0.12em] text-parchment uppercase transition-colors duration-500 hover:text-ink max-lg:h-80 max-lg:w-full max-lg:text-[length:calc(var(--spacing)*19)]`}
              >
                <span className="absolute inset-0 translate-y-full bg-parchment transition-transform duration-600 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:translate-y-0" />
                <span className="relative">Let&apos;s connect</span>
                <span data-btn-arrow className="relative transition-transform duration-500 ease-[cubic-bezier(.2,.8,.1,1)] group-hover:translate-x-6">
                  <Arrow />
                </span>
              </a>
            </div>

            <div className={`mt-46 flex w-357 items-center gap-22 text-[length:calc(var(--spacing)*14)] font-medium tracking-[0.17em] text-sepia/80 uppercase max-lg:w-full max-lg:text-[length:calc(var(--spacing)*17)]`}>
              <span data-find>Find me on</span>
              <span data-find-line className="h-px flex-1 bg-sepia/35" />
            </div>

            <ul data-icons className="mt-24 flex gap-24 max-lg:gap-34">
              {SOCIALS.map((s) => (
                <li key={s.name} data-icon>
                  <a
                    href={s.href}
                    aria-label={s.name}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="block size-61 rounded-full drop-shadow-[0_calc(var(--spacing)*6)_calc(var(--spacing)*8)_rgba(0,0,0,0.55)] transition-[translate,rotate,filter] duration-500 ease-[cubic-bezier(.2,.8,.1,1)] hover:-translate-y-6 hover:-rotate-8 hover:drop-shadow-[0_calc(var(--spacing)*14)_calc(var(--spacing)*12)_rgba(0,0,0,0.5)] max-lg:size-72"
                  >
                    <Image src={s.icon} alt="" width={160} height={160} className="size-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* paper props under the clipboard */}
          <Props />

          {/* clipboard portrait */}
          <div className="absolute z-10 top-22 left-1268 w-548 rotate-[6.5deg] max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:mx-auto max-lg:mt-110 max-lg:w-460 max-lg:rotate-[3deg]">
            <div data-board-shadow-wrap className="absolute inset-0">
              <div data-board-shadow className="absolute inset-0">
                <Image
                  src="/hero/board.webp"
                  alt=""
                  width={644}
                  height={1030}
                  quality={90}
                  sizes="(min-width: 1024px) 32vw, 75vw"
                  className="h-auto w-full blur-[calc(var(--spacing)*14)] brightness-0 opacity-75"
                />
              </div>
            </div>
            <div data-board-tilt className="relative">
              <div data-board className="relative will-change-transform">
                <Image
                  src="/hero/board.webp"
                  alt="Sketch of Amaan speaking into a microphone, clipped to a wooden board"
                  width={644}
                  height={1030}
                  quality={90}
                  preload
                  sizes="(min-width: 1024px) 32vw, 75vw"
                  className="h-auto w-full select-none"
                  draggable={false}
                />
              </div>
            </div>
          </div>
          {/* props resting on top of the clipboard */}
          <Props front />
        </div>

        {/* film grain */}
        <div
          data-grain
          className="pointer-events-none absolute inset-0 bg-[url(/hero/grain.png)] opacity-80 mix-blend-overlay"
        />
      </section>
    </>
  );
}
