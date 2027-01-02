"use client";

import type { RefObject } from "react";
import { gsap, useGSAP, SplitText } from "@/lib/gsap";
import { thumpStamps, writeNotes } from "@/components/paper/motion";

/**
 * Each portrait is sketched in from the top, then its speech bubble pops out
 * of the tail, the tail is inked and a marker sweeps across the key phrase.
 */
export function useVoicesMotion(root: RefObject<HTMLElement | null>) {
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
          .from(q("[data-mast-rule]"), { scaleX: 0, transformOrigin: "0% 50%", duration: 1.6 }, 0)
          .from(q("[data-mast-item]"), { autoAlpha: 0, y: 10, duration: 1, stagger: 0.1 }, 0.1)
          .from(title.chars, { yPercent: 110, duration: 1.3, stagger: 0.035 }, 0.2)
          .from(q("[data-intro]"), { autoAlpha: 0, y: 16, duration: 1.1 }, 0.6)
          .from(q("[data-ticket]"), { autoAlpha: 0, y: -30, rotation: -12, duration: 1.1, ease: "back.out(1.6)", stagger: 0.2 }, 0.8);

        writeNotes(el);
        thumpStamps(el);

        // ---------- one voice at a time ----------
        const bubbles = q("[data-bubble]");
        q("[data-voice-photo]").forEach((photo, i) => {
          const bubble = bubbles[i];
          const tail = bubble.querySelector("[data-tail]");
          const marks = bubble.querySelectorAll("[data-mark]");
          const name = photo.parentElement?.querySelector("[data-voice-name]");
          const tailBox = bubble.querySelector("svg")!.getBoundingClientRect();
          const box = bubble.getBoundingClientRect();
          const origin = `${(((tailBox.left + tailBox.width / 2 - box.left) / box.width) * 100).toFixed(0)}% 110%`;

          gsap.set(marks, { backgroundSize: "0% 100%" });

          const tl = gsap.timeline({ scrollTrigger: { trigger: photo, start: "top 88%", once: true } });
          tl.fromTo(
            photo,
            { clipPath: "inset(0% 0% 100% 0%)", autoAlpha: 0 },
            { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, duration: 1.3, ease: "power2.inOut", clearProps: "clipPath" },
          )
            .from(bubble, { scale: 0.4, autoAlpha: 0, transformOrigin: origin, duration: 0.8, ease: "back.out(2.2)" }, 0.55)
            .from(tail, { drawSVG: "0%", duration: 0.5, ease: "power2.out" }, 0.9)
            .to(marks, { backgroundSize: "100% 100%", duration: 0.7, ease: "power2.inOut", stagger: 0.25 }, 1.2);
          if (name) tl.from(name, { autoAlpha: 0, x: -14, duration: 0.8, ease: "power3.out" }, 1);
        });

        // ---------- sparkles turn and pulse with the scroll ----------
        q("[data-sparkle]").forEach((s, i) => {
          gsap.to(s, {
            rotation: i % 2 ? 180 : -180,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 },
          });
          gsap.from(s, { scale: 0, duration: 0.8, ease: "back.out(3)", delay: i * 0.08, scrollTrigger: { trigger: s, start: "top 90%", once: true } });
        });

        gsap.from(q("[data-tape], [data-clip]"), {
          autoAlpha: 0,
          scaleX: 0.3,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 40%", once: true },
        });
      });
    },
    { scope: root },
  );
}
