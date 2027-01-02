"use client";

import type { RefObject } from "react";
import { gsap, useGSAP, ScrollTrigger, SplitText } from "@/lib/gsap";
import { thumpStamps, writeNotes } from "@/components/paper/motion";

const once = (trigger: Element, start = "top 86%") => ({ trigger, start, once: true });

/**
 * Scroll choreography for Building Communities: rules rule themselves,
 * prints drop onto the page and get taped down, chapters type in,
 * and the numbers count up at the foot of the page.
 */
export function useCommunityMotion(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ---------- opening ----------
        const title = SplitText.create(q("[data-title]"), { type: "lines,chars", mask: "lines" });
        gsap.from(title.chars, {
          yPercent: 110,
          rotation: 4,
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.03,
          scrollTrigger: once(q("[data-title]")[0]),
        });
        const lede = SplitText.create(q("[data-lede]"), { type: "words" });
        gsap.from(lede.words, {
          autoAlpha: 0,
          y: 8,
          filter: "blur(6px)",
          duration: 1,
          ease: "power3.out",
          stagger: 0.02,
          scrollTrigger: once(q("[data-lede]")[0]),
        });

        // ---------- hairline rules draw across the page ----------
        q("[data-rule]").forEach((r) => {
          const horizontal = (r as HTMLElement).dataset.rule === "x";
          gsap.from(r, {
            scaleX: horizontal ? 0 : 1,
            scaleY: horizontal ? 1 : 0,
            transformOrigin: horizontal ? "0% 50%" : "50% 0%",
            duration: 1.8,
            ease: "expo.inOut",
            scrollTrigger: once(r, "top 92%"),
          });
        });

        // ---------- prints drop onto the page, then get taped and clipped ----------
        q("[data-print]").forEach((print) => {
          const tl = gsap.timeline({ scrollTrigger: once(print, "top 90%") });
          tl.from(print, {
            autoAlpha: 0,
            y: -90,
            scale: 1.16,
            rotation: gsap.utils.random(-14, 14),
            duration: 1.1,
            ease: "back.out(1.3)",
          });
          const tape = print.querySelectorAll("[data-tape]");
          const clip = print.querySelectorAll("[data-clip]");
          if (tape.length) tl.from(tape, { scaleX: 0, transformOrigin: "0% 50%", duration: 0.45, ease: "power2.out" }, "-=0.35");
          if (clip.length) tl.from(clip, { autoAlpha: 0, y: -26, duration: 0.5, ease: "back.out(2.4)" }, "-=0.35");

          // and drift a little against the scroll
          gsap.to(print.querySelector("[data-print-inner]"), {
            y: gsap.utils.random(-34, -10),
            ease: "none",
            scrollTrigger: { trigger: print, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        // ---------- pinned and clipped scraps are tucked in at an angle ----------
        gsap.utils.toArray<HTMLElement>(q("[data-scrap]")).forEach((scrap) => {
          gsap.from(scrap, {
            autoAlpha: 0,
            y: 40,
            rotation: gsap.utils.random(-16, 16),
            duration: 1,
            delay: 0.35,
            ease: "back.out(1.6)",
            scrollTrigger: once(scrap, "top 92%"),
          });
        });

        // ---------- chapters ----------
        ScrollTrigger.batch(q("[data-entry]"), {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            batch.forEach((entry, i) => {
              gsap.from(entry.children, {
                autoAlpha: 0,
                y: 22,
                duration: 1,
                ease: "power3.out",
                stagger: 0.08,
                delay: i * 0.12,
              });
              gsap.from(entry.querySelector("[data-entry-rule]"), {
                scaleX: 0,
                transformOrigin: "0% 50%",
                duration: 1.2,
                ease: "expo.out",
                delay: i * 0.12 + 0.2,
              });
            }),
        });

        writeNotes(el);
        thumpStamps(el);

        // ---------- the quote, signed ----------
        const quote = q("[data-quote]")[0];
        gsap
          .timeline({ scrollTrigger: once(quote) })
          .from(quote.children[0], { autoAlpha: 0, scale: 0.4, rotation: -20, duration: 1, ease: "back.out(2)" })
          .from(quote.children[1], { autoAlpha: 0, y: 18, duration: 1, ease: "power3.out" }, "-=0.6")
          .fromTo(
            q("[data-sign]"),
            { clipPath: "inset(-30% 100% -30% 0%)" },
            { clipPath: "inset(-30% 0% -30% 0%)", duration: 1.6, ease: "power1.inOut" },
            "-=0.2",
          );

        // ---------- the numbers count up ----------
        const stats = q("[data-stats]")[0];
        gsap.from(stats.children, {
          autoAlpha: 0,
          y: 16,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: once(stats, "top 96%"),
        });
        q("[data-count]").forEach((n) => {
          const to = Number((n as HTMLElement).dataset.count);
          const counter = { v: 0 };
          gsap.to(counter, {
            v: to,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: once(stats, "top 96%"),
            onUpdate: () => {
              n.textContent = String(Math.round(counter.v));
            },
          });
        });
      });
    },
    { scope: root },
  );
}
