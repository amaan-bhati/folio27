"use client";

import type { RefObject } from "react";
import { gsap, useGSAP, ScrollTrigger, SplitText } from "@/lib/gsap";
import { drawRules, driftLayers, thumpStamps, writeNotes } from "@/components/paper/motion";

/**
 * Scroll choreography for the Project Archive:
 * the page slides over the hero, the masthead prints, the title rises,
 * and the project sheets are dealt onto the table in batches.
 */
export function useArchiveMotion(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ---------- the hero sinks back as the paper covers it ----------
        const hero = document.querySelector<HTMLElement>("[data-hero]");
        if (hero && window.matchMedia("(min-width: 1024px)").matches) {
          gsap.to(hero, {
            scale: 0.92,
            yPercent: -4,
            filter: "brightness(0.35)",
            transformOrigin: "50% 100%",
            ease: "none",
            scrollTrigger: { trigger: hero.nextElementSibling ?? el, start: "top bottom", end: "top top", scrub: true },
          });
        }

        // ---------- masthead ----------
        drawRules(q("[data-mast-rule]"), el);
        gsap.from(q("[data-mast-item]"), {
          autoAlpha: 0,
          y: 14,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });

        // ---------- title: letters rise out of the page ----------
        const title = SplitText.create(q("[data-title]"), { type: "words,chars", mask: "chars" });
        gsap.from(title.chars, {
          yPercent: 105,
          duration: 1.5,
          ease: "expo.out",
          stagger: { each: 0.045, from: "center" },
          scrollTrigger: { trigger: q("[data-title]")[0], start: "top 85%", once: true },
        });
        gsap.from(q("[data-sub]"), {
          autoAlpha: 0,
          letterSpacing: "0.7em",
          duration: 1.8,
          ease: "expo.out",
          scrollTrigger: { trigger: q("[data-sub]")[0], start: "top 90%", once: true },
        });

        // ---------- filters ----------
        gsap.from(q("[data-tab-item]"), {
          autoAlpha: 0,
          y: 18,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: q("[data-tab-item]")[0], start: "top 92%", once: true },
        });
        gsap.from(q("[data-tab-marker]"), {
          scaleX: 0,
          duration: 1.2,
          delay: 0.5,
          ease: "expo.out",
          scrollTrigger: { trigger: q("[data-tab-item]")[0], start: "top 92%", once: true },
        });

        // ---------- margin furniture ----------
        writeNotes(el);
        thumpStamps(el);
        driftLayers(el);
        gsap.from(q("[data-side] > *"), {
          autoAlpha: 0,
          y: 30,
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: q("[data-side]")[0], start: "top 85%", once: true },
        });

        // ---------- project sheets are dealt onto the table ----------
        const cards = q("[data-card]");
        cards.forEach((card) => {
          gsap.set(card.querySelector("[data-top]"), {
            autoAlpha: 0,
            y: 160,
            rotation: gsap.utils.random(-7, 7),
            transformOrigin: "50% 100%",
          });
          gsap.set(card.querySelectorAll("[data-sheet]"), { autoAlpha: 0, y: 200, rotation: gsap.utils.random(-10, 10) });
          gsap.set(card.querySelector("img"), { scale: 1.25, filter: "blur(6px)" });
        });

        ScrollTrigger.batch(cards, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => {
            batch.forEach((card, i) => {
              const d = i * 0.13;
              gsap.to(card.querySelectorAll("[data-sheet]"), {
                autoAlpha: 1,
                y: 0,
                rotation: 0,
                duration: 1.3,
                ease: "expo.out",
                delay: d,
                stagger: 0.07,
                clearProps: "transform",
              });
              gsap.to(card.querySelector("[data-top]"), {
                autoAlpha: 1,
                y: 0,
                rotation: 0,
                duration: 1.2,
                ease: "back.out(1.15)",
                delay: d + 0.12,
                clearProps: "transform",
              });
              gsap.to(card.querySelector("img"), {
                scale: 1,
                filter: "blur(0px)",
                duration: 1.6,
                ease: "expo.out",
                delay: d + 0.3,
                clearProps: "scale,filter,transform",
              });
            });
          },
        });
      });
    },
    { scope: root },
  );
}
