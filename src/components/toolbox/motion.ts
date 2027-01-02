"use client";

import type { RefObject } from "react";
import { gsap, useGSAP, ScrollTrigger, SplitText } from "@/lib/gsap";
import { thumpStamps } from "@/components/paper/motion";

/**
 * Specimen cards tip forward out of the catalogue one by one, their
 * experience dots ink in, and the rows slide gently against each other
 * while the page scrolls.
 */
export function useToolboxMotion(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
        });
        const title = SplitText.create(q("[data-title]"), { type: "chars", mask: "chars" });
        head
          .from(q("[data-mast-rule]"), { scaleX: 0, transformOrigin: "0% 50%", duration: 1.6 }, 0)
          .from(q("[data-mast-item]"), { autoAlpha: 0, y: 12, duration: 1, stagger: 0.08 }, 0.1)
          .from(title.chars, { yPercent: 110, duration: 1.4, stagger: 0.06 }, 0.2)
          .from(q("[data-vrule]"), { scaleY: 0, duration: 1.2, stagger: 0.15 }, 0.5)
          .from(q("[data-intro]"), { autoAlpha: 0, x: -16, duration: 1.1, stagger: 0.15 }, 0.6)
          .from(q("[data-aside]"), { autoAlpha: 0, y: 14, duration: 1, stagger: 0.1 }, 0.8);

        thumpStamps(el);

        // ---------- cards tip forward out of the drawer ----------
        const cards = q("[data-tool]");
        gsap.set(cards, { transformPerspective: 1100, transformOrigin: "50% 0%" });
        gsap.set(q("[data-tool-face]"), { autoAlpha: 0 });

        ScrollTrigger.batch(cards, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            batch.forEach((card, i) => {
              const d = i * 0.1;
              gsap.fromTo(
                card,
                { rotationX: -75, y: -40, autoAlpha: 0 },
                { rotationX: 0, y: 0, autoAlpha: 1, duration: 1.3, ease: "back.out(1.2)", delay: d },
              );
              gsap.to(card.querySelector("[data-tool-face]"), { autoAlpha: 1, duration: 0.5, delay: d });
              gsap.from(card.querySelector("[data-tool-icon]"), {
                scale: 0,
                rotation: -90,
                duration: 1,
                ease: "back.out(2.4)",
                delay: d + 0.45,
              });
              gsap.from(card.querySelectorAll('[data-dot="on"]'), {
                scale: 0,
                duration: 0.4,
                ease: "back.out(3)",
                stagger: 0.08,
                delay: d + 0.6,
              });
            }),
        });

        // ---------- rows drift against each other ----------
        q("[data-tool-row]").forEach((row, r) => {
          if (!window.matchMedia("(min-width: 1024px)").matches) return;
          gsap.fromTo(
            row,
            { x: (r % 2 ? -1 : 1) * 24 },
            {
              x: (r % 2 ? 1 : -1) * 24,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        // ---------- colophon ----------
        gsap.from(q("[data-colophon] > *"), {
          autoAlpha: 0,
          y: 16,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: q("[data-colophon]")[0], start: "top 95%", once: true },
        });
        gsap.fromTo(
          q("[data-sign]"),
          { clipPath: "inset(-30% 100% -30% 0%)" },
          {
            clipPath: "inset(-30% 0% -30% 0%)",
            duration: 1.8,
            ease: "power1.inOut",
            scrollTrigger: { trigger: q("[data-colophon]")[0], start: "top 95%", once: true },
          },
        );
      });
    },
    { scope: root },
  );
}
