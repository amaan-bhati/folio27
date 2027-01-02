"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, Draggable } from "@/lib/gsap";

/*
 * Paper props on the table. Positions, widths and tilts are in design px of
 * the 1818x1132 hero reference (see hero.tsx). `depth` is how far a prop
 * drifts with the cursor; higher means closer to the camera.
 */

type Prop = {
  id: string;
  label: string;
  href: string;
  src: string;
  w: number;
  h: number;
  depth: number;
  place: string;
  mobile?: boolean;
  front?: boolean;
};

const PROPS: Prop[] = [
  {
    id: "notebook",
    label: "My journey notebook",
    href: "#journey",
    src: "/hero/props/notebook.webp",
    w: 661,
    h: 984,
    depth: 10,
    place: "top-42 left-608 w-254 rotate-[-2deg] z-[2]",
  },
  {
    id: "mentorship",
    label: "Mentorship notes",
    href: "#community",
    src: "/hero/props/mentorship.webp",
    w: 760,
    h: 651,
    depth: 14,
    place: "top-58 left-872 w-214 rotate-[4deg] z-[3]",
    mobile: true,
  },
  {
    id: "polaroid",
    label: "Speaking at events",
    href: "#community",
    src: "/hero/props/polaroid.webp",
    w: 171,
    h: 183,
    depth: 18,
    place: "top-50 left-1108 w-192 rotate-[7.5deg] z-[3] rounded-[calc(var(--spacing)*2)]",
    mobile: true,
  },
  {
    id: "projects",
    label: "Projects",
    href: "#work",
    src: "/hero/props/projects.webp",
    w: 760,
    h: 584,
    depth: 12,
    place: "top-262 left-882 w-214 rotate-[1deg] z-[3]",
    mobile: true,
  },
  {
    id: "idcard",
    label: "KIIT Fest 2024 organising committee badge",
    href: "#community",
    src: "/hero/props/idcard.webp",
    w: 760,
    h: 982,
    depth: 16,
    place: "top-236 left-1088 w-262 rotate-[11deg] z-[1]",
    mobile: true,
  },
  {
    id: "ticket",
    label: "Building in public, every day",
    href: "#work",
    src: "/hero/props/ticket.webp",
    w: 760,
    h: 340,
    depth: 11,
    place: "top-456 left-728 w-296 rotate-[3deg] z-[3]",
    mobile: true,
  },
  {
    id: "github",
    label: "GitHub contributions",
    href: "https://github.com/amaan-bhati",
    src: "/hero/props/github.webp",
    w: 760,
    h: 589,
    depth: 13,
    place: "top-618 left-606 w-282 rotate-[-5deg] z-[3]",
    mobile: true,
  },
  {
    id: "envelope",
    label: "Say hello",
    href: "#connect",
    src: "/hero/props/envelope.webp",
    w: 760,
    h: 531,
    depth: 9,
    place: "top-588 left-920 w-290 rotate-[-4deg] z-[3]",
    mobile: true,
  },
  {
    id: "writings",
    label: "Writings",
    href: "#writings",
    src: "/hero/props/writings.webp",
    w: 760,
    h: 506,
    depth: 15,
    place: "top-824 left-562 w-226 rotate-[2deg] z-[3]",
    mobile: true,
  },
  {
    id: "community",
    label: "Community",
    href: "#community",
    src: "/hero/props/community.webp",
    w: 760,
    h: 472,
    depth: 12,
    place: "top-828 left-816 w-276 rotate-[-1deg] z-[3]",
    mobile: true,
  },
  {
    id: "note",
    label: "What I do at Keploy",
    href: "#about",
    src: "/hero/props/note.webp",
    w: 760,
    h: 613,
    depth: 17,
    place: "top-834 left-1104 w-230 rotate-[4deg] z-[3]",
    mobile: true,
  },
  {
    id: "compass",
    label: "Where I'm headed",
    href: "#journey",
    src: "/hero/props/compass.webp",
    w: 154,
    h: 202,
    depth: 22,
    place: "top-676 left-1612 w-196",
    front: true,
  },
  {
    id: "pencil",
    label: "Write to me",
    href: "#connect",
    src: "/hero/props/pencil.webp",
    w: 262,
    h: 36,
    depth: 8,
    place: "top-1078 left-1030 w-330 rotate-[-13deg]",
    front: true,
  },
];

export function Props({ front = false }: { front?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!window.matchMedia("(pointer: fine) and (min-width: 1024px)").matches) return;

      const bounds = root.current!.closest<HTMLElement>("[data-hero]")!;
      let z = 40;

      const drags = gsap.utils.toArray<HTMLElement>("[data-prop]", root.current).map((el) => {
        const lift = el.querySelector<HTMLElement>("[data-lift]")!;
        const link = el.querySelector<HTMLAnchorElement>("a")!;
        let moved = false;

        // a drag must not also follow the link
        link.addEventListener("click", (e) => {
          if (moved) e.preventDefault();
        });

        return Draggable.create(el, {
          type: "x,y",
          bounds,
          inertia: true,
          edgeResistance: 0.75,
          dragClickables: true,
          minimumMovement: 6,
          onPress() {
            moved = false;
            el.style.zIndex = String(++z);
            gsap.to(lift, { scale: 1.07, duration: 0.35, ease: "power3.out", overwrite: "auto" });
          },
          onDragStart() {
            moved = true;
          },
          onDrag() {
            gsap.to(el, {
              rotation: gsap.utils.clamp(-14, 14, this.deltaX * 0.9),
              duration: 0.4,
              ease: "power2.out",
              overwrite: "auto",
            });
          },
          onRelease() {
            gsap.to(lift, { scale: 1, duration: 0.9, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
          },
          onThrowComplete() {
            gsap.to(el, { rotation: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" });
          },
        })[0];
      });

      return () => drags.forEach((d) => d.kill());
    },
    { scope: root },
  );

  const items = PROPS.filter((p) => !!p.front === front);

  return (
    <div
      ref={root}
      className={
        front
          ? "contents max-lg:hidden"
          : "contents max-lg:mt-110 max-lg:grid max-lg:grid-cols-2 md:max-lg:grid-cols-3 max-lg:items-center max-lg:gap-x-36 max-lg:gap-y-44"
      }
    >
      {items.map((p) => (
        <div
          key={p.id}
          data-prop
          className={`absolute ${p.place} max-lg:relative max-lg:top-auto max-lg:left-auto max-lg:w-full ${p.mobile ? "" : "max-lg:hidden"} ${front ? "z-20" : ""}`}
        >
          <div data-par data-depth={p.depth}>
            <div data-lift>
              <div data-pop className="will-change-transform">
                <a
                  href={p.href}
                  aria-label={p.label}
                  draggable={false}
                  target={p.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group block cursor-grab transition-[translate,scale,rotate] duration-500 ease-[cubic-bezier(.2,.8,.1,1)] hover:-translate-y-8 hover:scale-[1.035] hover:rotate-[-1.5deg] active:cursor-grabbing"
                >
                  <Image
                    src={p.src}
                    alt=""
                    width={p.w}
                    height={p.h}
                    draggable={false}
                    sizes="(min-width: 1024px) 20vw, 45vw"
                    className="h-auto w-full select-none drop-shadow-[0_calc(var(--spacing)*9)_calc(var(--spacing)*9)_rgba(0,0,0,0.55)] transition-[filter] duration-500 group-hover:drop-shadow-[0_calc(var(--spacing)*26)_calc(var(--spacing)*20)_rgba(0,0,0,0.5)]"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
