"use client";

import { gsap } from "@/lib/gsap";

/** Shared scroll reveals for the paper sections. All are no-ops if nothing matches. */

/** Handwritten notes: each line is "written" left to right, then the flourish is drawn. */
export function writeNotes(scope: Element) {
  scope.querySelectorAll<HTMLElement>("[data-hand]").forEach((note) => {
    const lines = note.querySelectorAll("[data-hand-line]");
    const stroke = note.querySelector("[data-hand-stroke]");
    gsap.set(lines, { clipPath: "inset(-20% 100% -30% 0%)" });
    if (stroke) gsap.set(stroke, { drawSVG: "0%" });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: note, start: "top 88%", once: true },
    });
    tl.to(lines, { clipPath: "inset(-20% 0% -30% 0%)", duration: 0.9, ease: "power1.inOut", stagger: 0.42 });
    if (stroke) tl.to(stroke, { drawSVG: "100%", duration: 0.7, ease: "power2.out" }, "-=0.15");
  });
}

/** Rubber stamps thump down onto the page, then turn slowly with the scroll. */
export function thumpStamps(scope: Element) {
  scope.querySelectorAll<HTMLElement>("[data-stamp]").forEach((stamp) => {
    gsap
      .timeline({ scrollTrigger: { trigger: stamp, start: "top 90%", once: true } })
      .from(stamp, { autoAlpha: 0, scale: 1.9, rotation: -50, duration: 0.5, ease: "power4.in" })
      .to(stamp, { scale: 0.96, duration: 0.08, ease: "power1.out" })
      .to(stamp, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });

    gsap.to(stamp.querySelector("svg"), {
      rotation: 140,
      ease: "none",
      scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: 1.2 },
    });
  });
}

/** Thin rules draw themselves from the left. */
export function drawRules(targets: gsap.TweenTarget, trigger: Element) {
  gsap.from(targets, {
    scaleX: 0,
    transformOrigin: "0% 50%",
    duration: 1.6,
    ease: "expo.out",
    stagger: 0.12,
    scrollTrigger: { trigger, start: "top 85%", once: true },
  });
}

/** Elements with data-speed drift against the scroll for depth. */
export function driftLayers(scope: Element) {
  scope.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
    const speed = Number(el.dataset.speed);
    gsap.to(el, {
      yPercent: speed * -100,
      ease: "none",
      scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: true },
    });
  });
}
