"use client";

import type { RefObject } from "react";
import { gsap, useGSAP, SplitText } from "@/lib/gsap";
import { thumpStamps } from "@/components/paper/motion";

/**
 * The front page prints itself: rules run across, the name is set letter
 * by letter, the headline rises line by line, the portrait develops inside
 * its frame and the signature is written last.
 */
export function useAboutMotion(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headline = SplitText.create(q("[data-headline] > span"), { type: "lines", mask: "lines" });

        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: { trigger: el, start: "top 65%", once: true },
        });

        tl.from(q("[data-rule]"), { scaleX: 0, transformOrigin: "0% 50%", duration: 1.6, stagger: 0.1 }, 0)
          .from(q("[data-line-item]"), { autoAlpha: 0, y: 12, duration: 1, stagger: 0.06 }, 0.15)
          .from(
            q("[data-name-ch]"),
            { yPercent: 110, rotation: 3, duration: 1.5, stagger: { each: 0.05, from: "edges" } },
            0.2,
          )
          .from(q("[data-kicker]"), { autoAlpha: 0, x: -20, duration: 1 }, 0.6)
          .from(headline.lines, { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.65)
          .from(q("[data-body]"), { autoAlpha: 0, y: 20, filter: "blur(6px)", duration: 1.2 }, 0.95)
          .from(q("[data-cta]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.1, ease: "back.out(1.6)" }, 1.1)
          // the portrait develops inside its frame
          .from(q("[data-photo-frame]"), { clipPath: "inset(0% 0% 100% 0%)", duration: 1.6, ease: "expo.inOut" }, 0.4)
          .fromTo(
            q("[data-photo-img]"),
            { scale: 1.35, filter: "brightness(1.8) blur(8px)" },
            { scale: 1, filter: "brightness(1) blur(0px)", duration: 2.2, clearProps: "filter" },
            0.7,
          )
          .from(q("[data-blend]"), { autoAlpha: 0, y: -8, duration: 0.5, stagger: 0.025, ease: "power2.out" }, 1.0)
          .from(q("[data-blend-line]"), { scaleY: 0, transformOrigin: "50% 0%", duration: 1.2 }, 1.6)
          .from(q("[data-quote]"), { autoAlpha: 0, y: 14, duration: 1 }, 1.3)
          .fromTo(
            q("[data-sign]"),
            { clipPath: "inset(-40% 100% -40% 0%)" },
            { clipPath: "inset(-40% 0% -40% 0%)", duration: 1.8, ease: "power1.inOut" },
            1.5,
          )
          .from(q("[data-freelance]"), { autoAlpha: 0, duration: 1 }, 1.8);

        thumpStamps(el);

        // the scroll cue keeps nudging downward
        gsap.to(q("[data-scroll-cue] svg"), { y: 5, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: -1 });

        // portrait drifts inside the frame while the page scrolls
        gsap.fromTo(
          q("[data-photo-img]"),
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );

        // the name opens up a little as the page leaves
        gsap.to(q("[data-name]"), {
          letterSpacing: "0.02em",
          ease: "none",
          scrollTrigger: { trigger: el, start: "center center", end: "bottom top", scrub: true },
        });

        // a slight tilt of the portrait toward the cursor
        if (window.matchMedia("(pointer: fine)").matches) {
          const frame = q("[data-photo-frame]")[0] as HTMLElement;
          gsap.set(frame, { transformPerspective: 1200 });
          const rx = gsap.quickTo(frame, "rotationX", { duration: 1, ease: "power3.out" });
          const ry = gsap.quickTo(frame, "rotationY", { duration: 1, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = frame.getBoundingClientRect();
            ry(((e.clientX - r.left) / r.width - 0.5) * 6);
            rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
          frame.addEventListener("pointermove", move);
          frame.addEventListener("pointerleave", leave);
          return () => {
            frame.removeEventListener("pointermove", move);
            frame.removeEventListener("pointerleave", leave);
          };
        }
      });
    },
    { scope: root },
  );
}
