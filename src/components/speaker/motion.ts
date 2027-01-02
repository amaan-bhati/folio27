"use client";

import type { RefObject } from "react";
import { gsap, useGSAP, SplitText } from "@/lib/gsap";
import { writeNotes } from "@/components/paper/motion";

type LenisLike = { scrollTo: (target: Element | number, opts?: { offset?: number; duration?: number }) => void };

/**
 * The house lights go down on the title, then the curtains part: on scroll,
 * or at once when "Open the stage" is pressed. The spotlight flickers on,
 * the speaker steps into it and the session cards are dealt onto the stage.
 */
export function useSpeakerMotion(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();
      const stage = q("[data-stage]")[0];
      const button = q("[data-open-stage]")[0] as HTMLButtonElement;

      // Without motion the button just takes you down to the stage.
      const goToStage = () => {
        const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
        if (lenis) lenis.scrollTo(stage, { offset: -40, duration: 1.6 });
        else stage.scrollIntoView({ behavior: "smooth" });
      };

      mm.add("(prefers-reduced-motion: reduce)", () => {
        button.addEventListener("click", goToStage);
        return () => button.removeEventListener("click", goToStage);
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ---------- the title on the front curtain ----------
        const title = SplitText.create(q("[data-title]"), { type: "words,chars", mask: "chars" });
        gsap
          .timeline({ defaults: { ease: "expo.out" }, scrollTrigger: { trigger: el, start: "top 70%", once: true } })
          .from(title.chars, { yPercent: 110, duration: 1.4, stagger: 0.045 }, 0)
          .from(q("[data-front-star]"), { scale: 0, rotation: -180, duration: 1.2, ease: "back.out(2)" }, 0.5)
          .from(q("[data-front-item]"), { autoAlpha: 0, y: 16, duration: 1.1, stagger: 0.12 }, 0.35)
          .from(button, { autoAlpha: 0, y: 16, duration: 1 }, 0.8);

        // the velvet sways a little as the page moves
        gsap.to(q("[data-front-velvet]"), {
          xPercent: -1.2,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true },
        });

        writeNotes(el);

        // ---------- curtains closed, stage dark ----------
        const curtains = q("[data-curtains]")[0];
        const cards = q("[data-talk]");
        gsap.set(curtains, { autoAlpha: 1 });
        gsap.set(q("[data-spot]"), { autoAlpha: 0 });

        const open = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
        open
          .to(q('[data-curtain="l"]'), { xPercent: -100, scaleX: 0.5, duration: 2, ease: "power3.inOut" }, 0)
          .to(q('[data-curtain="r"]'), { xPercent: 100, scaleX: 0.5, duration: 2, ease: "power3.inOut" }, 0)
          .set(curtains, { autoAlpha: 0 })
          // a stage light warming up: two stutters, then on
          .to(q("[data-spot]"), { autoAlpha: 0.5, duration: 0.08 }, 0.9)
          .to(q("[data-spot]"), { autoAlpha: 0.1, duration: 0.1 }, 1.0)
          .to(q("[data-spot]"), { autoAlpha: 0.8, duration: 0.08 }, 1.14)
          .to(q("[data-spot]"), { autoAlpha: 0.25, duration: 0.12 }, 1.24)
          .to(q("[data-spot]"), { autoAlpha: 1, duration: 0.9 }, 1.4)
          .fromTo(
            q("[data-speaker-photo]"),
            { autoAlpha: 0, y: 40, filter: "brightness(0.2)" },
            { autoAlpha: 1, y: 0, filter: "brightness(1)", duration: 1.6, clearProps: "filter" },
            1.2,
          )
          .from(q("[data-drape]"), { xPercent: (i) => (i ? 30 : -30), duration: 2 }, 0.6)
          .from(q("[data-stage-label]"), { autoAlpha: 0, y: -10, duration: 1 }, 1.3)
          .from(q("[data-stage-rule]"), { scaleX: 0, duration: 1.4, ease: "expo.out" }, 1.4)
          .from(q("[data-stage-stat]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.1 }, 1.6)
          .from(q("[data-audience]"), { yPercent: 40, autoAlpha: 0, duration: 1.4 }, 1.4)
          .from(
            cards,
            {
              y: 260,
              rotation: (i) => (i % 2 ? 7 : -7),
              autoAlpha: 0,
              duration: 1.2,
              stagger: 0.09,
              ease: "back.out(1.2)",
            },
            1.9,
          )
          .from(q("[data-talk] [data-clip], [data-talk] [data-tape]"), { autoAlpha: 0, y: -24, duration: 0.5, stagger: 0.1, ease: "back.out(3)" }, 2.8);

        // numbers count up as the stats arrive
        q("[data-count]").forEach((n, i) => {
          const end = Number((n as HTMLElement).dataset.count);
          const o = { v: 0 };
          open.to(o, { v: end, duration: 1.8, onUpdate: () => (n.textContent = String(Math.round(o.v))) }, 1.7 + i * 0.08);
        });

        const play = () => open.play();
        const onClick = () => {
          goToStage();
          gsap.delayedCall(0.5, play);
        };
        button.addEventListener("click", onClick);

        gsap.timeline({ scrollTrigger: { trigger: stage, start: "top 60%", once: true, onEnter: play } });

        // a slow sway of the spotlight once it is on
        gsap.to(q("[data-spot]"), { rotation: 2.5, transformOrigin: "50% 0%", duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1 });

        return () => button.removeEventListener("click", onClick);
      });
    },
    { scope: root },
  );
}
