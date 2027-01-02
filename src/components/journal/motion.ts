"use client";

import type { RefObject } from "react";
import { gsap, useGSAP, ScrollTrigger, SplitText } from "@/lib/gsap";
import { thumpStamps, writeNotes } from "@/components/paper/motion";

/**
 * The books are drawn off the shelf one after another, tipping up from the
 * table, then their ribbons drop and the corner guards snap on.
 */
export function useJournalMotion(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ---------- heading ----------
        const title = SplitText.create(q("[data-title]"), { type: "words,chars", mask: "chars" });
        gsap
          .timeline({ defaults: { ease: "expo.out" }, scrollTrigger: { trigger: el, start: "top 70%", once: true } })
          .from(title.chars, { yPercent: 105, duration: 1.4, stagger: 0.06 }, 0)
          .from(q("[data-vrule]"), { scaleY: 0, duration: 1.2, stagger: 0.2 }, 0.3)
          .from(q("[data-intro]"), { autoAlpha: 0, x: -16, duration: 1.1 }, 0.5)
          .from(q("[data-margin]"), { autoAlpha: 0, y: 18, duration: 1, stagger: 0.12 }, 0.6);

        writeNotes(el);
        thumpStamps(el);

        // ---------- books come off the shelf ----------
        const books = q("[data-book]");
        gsap.set(books, { transformPerspective: 1200, transformOrigin: "50% 100%" });
        ScrollTrigger.batch(books, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            batch.forEach((book, i) => {
              const d = i * 0.09;
              gsap.fromTo(
                book,
                { autoAlpha: 0, y: 90, rotationX: 38, rotation: i % 2 ? 3 : -3 },
                { autoAlpha: 1, y: 0, rotationX: 0, rotation: 0, duration: 1.3, ease: "expo.out", delay: d },
              );
              gsap.from(book.querySelector("[data-ribbon]"), { scaleY: 0, duration: 0.7, ease: "back.out(2.5)", delay: d + 0.7 });
              gsap.from(book.querySelector("[data-corner]"), { scale: 0, transformOrigin: "100% 0%", duration: 0.5, ease: "back.out(3)", delay: d + 0.6 });
              gsap.from(book.querySelectorAll("[data-tag]"), { autoAlpha: 0, y: 8, duration: 0.5, stagger: 0.06, delay: d + 0.8 });
            }),
        });

        // ---------- colophon ----------
        const quote = SplitText.create(q("[data-quote]"), { type: "words" });
        gsap
          .timeline({ scrollTrigger: { trigger: q("[data-rule]")[0], start: "top 92%", once: true } })
          .from(q("[data-rule]"), { scaleX: 0, transformOrigin: "0% 50%", duration: 1.6, ease: "expo.out" }, 0)
          .from(q("[data-foot]"), { autoAlpha: 0, y: 14, duration: 0.9, stagger: 0.1, ease: "power3.out" }, 0.2)
          .from(quote.words, { autoAlpha: 0, y: 8, filter: "blur(4px)", duration: 0.7, stagger: 0.05, ease: "power2.out", clearProps: "filter" }, 0.5);
      });
    },
    { scope: root },
  );
}
