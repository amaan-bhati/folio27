"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  /** Fired as the clouds start to part, so the hero intro can play underneath. */
  onReveal: () => void;
  /** Fired once the preloader is fully gone. */
  onDone: () => void;
};

/* ------------------------------------------------------------------ */
/* Cloud layer: a full-screen fragment shader of drifting, domain-warped */
/* fbm noise. `progress` 0 -> 1 dissolves it from the centre outwards,   */
/* with a faint warm mist glowing along the dissolving edge.             */
/* ------------------------------------------------------------------ */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform float uProgress;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 6; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  vec2 p = uv * vec2(uRes.x / uRes.y, 1.0) * 2.4;
  float t = uTime * 0.07;

  vec2 q = vec2(fbm(p + vec2(t, -t * 0.6)), fbm(p + vec2(5.2, 1.3) - t));
  float n = fbm(p + 2.2 * q + vec2(t * 0.4, -t * 0.25));

  // clouds clear from the centre outwards, broken up by the noise
  float d = distance(uv * vec2(uRes.x / uRes.y, 1.0), vec2(0.5 * uRes.x / uRes.y, 0.5));
  float field = n * 0.78 + d * 0.42;

  float soft = 0.16;
  float th = mix(-soft, 1.05 + soft, uProgress);
  float alpha = smoothstep(th - soft, th + soft, field);

  vec3 ink = vec3(0.086, 0.063, 0.043);
  vec3 col = ink + vec3(0.075, 0.062, 0.048) * smoothstep(0.25, 0.85, n);

  // warm mist along the dissolving edge
  float edge = smoothstep(th - soft, th, field) * (1.0 - smoothstep(th, th + soft * 1.6, field));
  col += vec3(0.95, 0.82, 0.64) * edge * 0.16 * smoothstep(0.0, 0.08, uProgress);

  // film grain
  col += (hash(uv * uRes + fract(uTime) * 91.7) - 0.5) * 0.035;

  gl_FragColor = vec4(col * alpha, alpha);
}`;

function createClouds(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = shader(gl.VERTEX_SHADER, VERT);
  const fs = shader(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;

  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  // one oversized triangle covers the screen
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "uRes");
  const uTime = gl.getUniformLocation(prog, "uTime");
  const uProgress = gl.getUniformLocation(prog, "uProgress");

  const state = { progress: 0 };
  const resize = () => {
    // clouds are soft, so render below native resolution
    const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.6;
    canvas.width = Math.round(window.innerWidth * scale);
    canvas.height = Math.round(window.innerHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener("resize", resize);

  const start = performance.now();
  const render = () => {
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (performance.now() - start) / 1000);
    gl.uniform1f(uProgress, state.progress);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  render();
  gsap.ticker.add(render);

  return {
    state,
    destroy() {
      gsap.ticker.remove(render);
      window.removeEventListener("resize", resize);
    },
  };
}

export function Preloader({ onReveal, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const canvas = el.querySelector<HTMLCanvasElement>("[data-clouds]")!;
      const counter = el.querySelector<HTMLElement>("[data-counter]")!;
      const label = el.querySelector<HTMLElement>("[data-label]")!;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const clouds = reduced ? null : createClouds(canvas);
      // the canvas paints the ink once WebGL is up; until then the div does
      if (clouds) gsap.set(el, { backgroundColor: "transparent" });

      gsap.from([counter, label], {
        autoAlpha: 0,
        y: 14,
        filter: "blur(12px)",
        duration: 1.2,
        stagger: 0.12,
        ease: "expo.out",
      });

      let finished = false;
      const exit = () => {
        if (finished) return;
        finished = true;
        const tl = gsap.timeline({
          onComplete: () => {
            clouds?.destroy();
            onDone();
          },
        });
        tl.to([counter, label], {
          autoAlpha: 0,
          y: -10,
          scale: 1.04,
          filter: "blur(14px)",
          duration: 0.9,
          stagger: 0.06,
          ease: "power3.in",
        });
        if (clouds) {
          tl.to(clouds.state, { progress: 1, duration: 2.6, ease: "power2.inOut" }, "-=0.25").add(onReveal, "<0.15");
        } else {
          tl.add(onReveal).to(el, { autoAlpha: 0, duration: 0.8, ease: "power2.out" });
        }
      };

      // Count follows real asset loading, with a floor so it never flashes by.
      // Only wait on images that are actually on screen: lazy or hidden ones
      // (mobile hides some props) never load, and each wait is capped anyway.
      const onScreen = (img: HTMLImageElement) =>
        img.checkVisibility() && img.getBoundingClientRect().top < window.innerHeight;
      const capped = (p: Promise<unknown>) =>
        Promise.race([p.catch(() => undefined), new Promise((r) => setTimeout(r, 6000))]);
      const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("[data-hero] img")).filter(onScreen);
      const jobs: Promise<unknown>[] = [capped(document.fonts.ready), ...imgs.map((img) => capped(img.decode()))];
      let loaded = 0;
      jobs.forEach((j) => j.then(() => (loaded += 1)));

      const proxy = { p: 0 };
      const minTime = reduced ? 0.3 : 2.2;
      const start = performance.now();
      const render = () => {
        counter.textContent = String(Math.round(proxy.p));
      };

      const loop = gsap.delayedCall(0.1, function tick() {
        if (proxy.p >= 99.5) {
          exit();
          return;
        }
        const elapsed = (performance.now() - start) / 1000;
        const target = Math.min((loaded / jobs.length) * 100, (elapsed / minTime) * 100, 100);
        gsap.to(proxy, { p: target, duration: 0.5, ease: "power3.out", overwrite: true, onUpdate: render });
        loop.restart(true);
      });

      return () => {
        loop.kill();
        clouds?.destroy();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="pointer-events-none fixed inset-0 z-50 bg-[#16100b]" aria-hidden>
      <canvas data-clouds className="absolute inset-0 size-full" />

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p
          data-counter
          className="font-serif text-[clamp(88px,13vw,200px)] leading-none font-light tracking-[-0.045em] text-cream tabular-nums"
        >
          0
        </p>
        <p
          data-label
          className="mt-6 text-[11px] font-medium tracking-[0.34em] text-sepia/70 uppercase md:text-xs"
        >
          Welcome to Amaan&apos;s portfolio
        </p>
      </div>
    </div>
  );
}
