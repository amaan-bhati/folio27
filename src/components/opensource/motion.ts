"use client";

import type { RefObject } from "react";
import { gsap, useGSAP, ScrollTrigger, SplitText } from "@/lib/gsap";
import { thumpStamps, writeNotes } from "@/components/paper/motion";

/**
 * The record card is dropped onto the desk and clipped down, its GitHub
 * screen wakes up, the year's calendar inks in as a wave from the oldest
 * week and the totals count up from zero.
 */
export function useOpenSourceMotion(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ---------- title ----------
        const title = SplitText.create(q("[data-title]"), { type: "chars", mask: "chars" });
        gsap
          .timeline({ defaults: { ease: "expo.out" }, scrollTrigger: { trigger: el, start: "top 70%", once: true } })
          .from(q("[data-os-vrule]"), { scaleY: 0, transformOrigin: "50% 0%", duration: 1.8 }, 0)
          .from(title.chars, { yPercent: 110, duration: 1.3, stagger: 0.05 }, 0.1)
          .from(q("[data-os-sub]"), { autoAlpha: 0, y: 14, duration: 1 }, 0.5);

        // ---------- the card drops, gets clipped and taped ----------
        const drop = q("[data-os-drop]")[0];
        gsap
          .timeline({ scrollTrigger: { trigger: drop, start: "top 85%", once: true } })
          .from(drop, { y: -180, rotation: -9, autoAlpha: 0, duration: 1.2, ease: "back.out(1.3)" })
          .from(q("[data-clip]"), { y: -40, autoAlpha: 0, duration: 0.5, ease: "back.out(3)" }, "-=0.45")
          .from(q("[data-tape]"), { scaleX: 0, autoAlpha: 0, duration: 0.5, ease: "power3.out" }, "<0.1")
          .fromTo(
            q("[data-os-screen]"),
            { filter: "brightness(0.15) contrast(1.4)" },
            { filter: "brightness(1) contrast(1)", duration: 0.9, ease: "power2.out", clearProps: "filter" },
            "-=0.5",
          )
          .from(q("[data-gh-bar]"), { autoAlpha: 0, y: -10, duration: 0.5 }, "<0.15")
          .from(q("[data-gh-avatar]"), { scale: 0.4, autoAlpha: 0, duration: 0.8, ease: "back.out(2)" }, "<0.1")
          .from(q("[data-gh-row]"), { autoAlpha: 0, x: 14, duration: 0.6, stagger: 0.05, ease: "power3.out" }, "<0.15")
          .from(q("[data-os-catalog]"), { autoAlpha: 0, y: 20, rotation: 4, duration: 0.8, ease: "back.out(1.6)" }, "<0.2");

        writeNotes(el);
        thumpStamps(el);

        // ---------- calendar ----------
        const act = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: q("[data-os-kicker]")[0], start: "top 85%", once: true },
        });
        act
          .from(q("[data-os-kicker]"), { autoAlpha: 0, y: 12, duration: 0.8 }, 0)
          .from(q("[data-os-kick-rule]"), { scaleX: 0, transformOrigin: "0% 50%", duration: 1.2, ease: "expo.out" }, 0.2)
          .from(
            q("[data-cell]"),
            {
              scale: 0,
              autoAlpha: 0,
              duration: 0.55,
              ease: "back.out(2.4)",
              // cells run week by week, so the grid is 53 "rows" of 7
              stagger: { grid: [53, 7], from: "start", amount: 1.8 },
            },
            0.2,
          )
          .from(q("[data-month]"), { autoAlpha: 0, y: 8, duration: 0.6, stagger: 0.04 }, 0.4)
          .from(q("[data-legend-cell]"), { scale: 0, duration: 0.5, stagger: 0.08, ease: "back.out(3)" }, 1.4)
          .from([q("[data-legend]"), q("[data-tip-line]")], { autoAlpha: 0, duration: 0.8 }, 1.3);

        // ---------- totals ----------
        gsap.from(q("[data-os-rule]"), {
          scaleX: 0,
          transformOrigin: "0% 50%",
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: q("[data-os-rule]")[0], start: "top 90%", once: true },
        });

        ScrollTrigger.batch(q("[data-stat]"), {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            batch.forEach((stat, i) => {
              const d = i * 0.09;
              gsap.from(stat, { autoAlpha: 0, y: 40, duration: 1, ease: "expo.out", delay: d });
              const num = stat.querySelector<HTMLElement>("[data-count]")!;
              const end = Number(num.dataset.count);
              const n = { v: 0 };
              num.textContent = "0";
              gsap.to(n, {
                v: end,
                duration: 1.8,
                delay: d + 0.15,
                ease: "power3.out",
                onUpdate: () => {
                  num.textContent = Math.round(n.v).toLocaleString("en-US");
                },
              });
            }),
        });

        // ---------- the card leans toward the pointer ----------
        const tilt = q("[data-os-tilt]")[0] as HTMLElement;
        const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.8, ease: "power3.out" });
        const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.8, ease: "power3.out" });
        gsap.set(tilt, { transformPerspective: 1200 });
        const move = (e: PointerEvent) => {
          const r = tilt.getBoundingClientRect();
          rx(((e.clientY - r.top) / r.height - 0.5) * -8);
          ry(((e.clientX - r.left) / r.width - 0.5) * 10);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        tilt.addEventListener("pointermove", move);
        tilt.addEventListener("pointerleave", leave);
        return () => {
          tilt.removeEventListener("pointermove", move);
          tilt.removeEventListener("pointerleave", leave);
        };
      });
    },
    { scope: root },
  );
}
