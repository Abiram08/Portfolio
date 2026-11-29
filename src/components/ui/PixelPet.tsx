"use client";

import { useEffect, useRef, useState } from "react";

/*
 * A small pixel wolf (own sprite). On the home page it starts asleep on top of
 * the last letter of the name heading; once the pointer comes near it wakes,
 * then chases the mouse, sits when it catches up and dozes off if left alone.
 * Sprites are 24×16 strings (side view: long body, long snout, upright ears,
 * bushy tail): "o" outline, "g" fur, "w" light fur, "d" dark
 * tail tip, "a" eye, "n" nose, "." empty. All frames face right; running left
 * mirrors them. Only on fine pointers, never under reduced motion, never clickable.
 */
const FRAMES = {
  sit: [
    "..............o.o.......",
    ".............ogogo......",
    ".............ogggo......",
    "............oggggoooo...",
    "............oggagwwwwn..",
    "............ogggwwwooo..",
    "............ogggwwo.....",
    "...........ogggwwwo.....",
    "..........odggwwwwo.....",
    ".........oddgggwwwo.....",
    "........odggggggwwo.....",
    ".......oggggggggwwo.....",
    "..ooo.ogggggggggowo.....",
    ".oddgoogggggggggowo.....",
    "oddgggggoggggggo.owo....",
    ".oooooooooooooo..ooo....",
  ],
  run1: [
    "........................",
    "........................",
    ".................o.o....",
    "................ogogo...",
    "................oggggooo",
    "..oo...........oggaggwwn",
    ".oddo.oooooooooggggwwoo.",
    ".odggogdddddddgggggwwo..",
    "..ogggggggggggggggwo....",
    "...oggggggwwwwwgggo.....",
    "....ooggoooooooggo......",
    "...ogo..........ogo.....",
    "..ogo............ogo....",
    ".ogo..............ogo...",
    ".oo................oo...",
    "........................",
  ],
  run2: [
    "........................",
    "........................",
    ".................o.o....",
    "................ogogo...",
    "................oggggooo",
    "..oo...........oggaggwwn",
    ".oddo.oooooooooggggwwoo.",
    ".odggogdddddddgggggwwo..",
    "..ogggggggggggggggwo....",
    "...oggggggwwwwwgggo.....",
    ".....ogggggggggo........",
    "......ogo....ogo........",
    ".....ogo......ogo.......",
    ".....ogo.....ogo........",
    ".....oo......oo.........",
    "........................",
  ],
  sleep: [
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "........................",
    "................o.o.....",
    ".......ooooooooogggo....",
    ".....oodddddddddgggwwo..",
    "....oggggggggggggogggo..",
    "...oggggggggggggggggwwo.",
    "..owwwwwddddggggggwwwo..",
    "...ooooooooooooooooooo..",
  ],
} as const;

type Frame = keyof typeof FRAMES;

const COLORS: Record<string, string> = {
  o: "#161616", // outline
  g: "#8a8f98", // grey fur
  w: "#d9dce1", // muzzle + chest
  d: "#4a4e55", // tail tip
  a: "#f5b400", // amber eyes
  n: "#161616", // nose
};

function toDataUri(rows: readonly string[]) {
  const w = rows[0].length;
  const h = rows.length;
  let rects = "";
  rows.forEach((row, y) => {
    [...row].forEach((c, x) => {
      const fill = COLORS[c];
      if (fill) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${fill}"/>`;
    });
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${rects}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const PET_W = 48; // 24×16 sprite at 2×
const PET_H = 32;
const STEP = 12; // px per tick while running
const TICK = 100; // ms
const NEAR = 40; // close enough to sit
const WAKE = 140; // pointer this close to the perch wakes it
const SLEEP_AFTER = 60; // idle ticks (~6s) before dozing off
const PERCH_SELECTOR = ".intro-name";

/** Viewport point at the top-centre of the perch letter, or null. */
function perchPoint(): { x: number; y: number } | null {
  const h = document.querySelector(PERCH_SELECTOR);
  const text = h?.firstChild;
  if (!text || text.nodeType !== Node.TEXT_NODE) return null;
  // the last letter of the name (the m of "Abiram")
  const i = (text.textContent?.trimEnd().length ?? 0) - 1;
  if (i < 0) return null;
  const range = document.createRange();
  range.setStart(text, i);
  range.setEnd(text, i + 1);
  const r = range.getBoundingClientRect();
  if (!r.width) return null;
  // line boxes carry leading above the glyph; sit on the letter itself
  // (lowercase letters stop at the x-height, lower than capitals)
  const lower = /[a-z]/.test(text.textContent?.[i] ?? "");
  return { x: r.left + r.width / 2, y: r.top + r.height * (lower ? 0.35 : 0.3) };
}

export function PixelPet() {
  const [enabled, setEnabled] = useState(false);
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !calm.matches);
    update();
    fine.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !el.current) return;
    const node = el.current;
    const sprites = Object.fromEntries(
      (Object.keys(FRAMES) as Frame[]).map((k) => [k, toDataUri(FRAMES[k])]),
    ) as Record<Frame, string>;

    let x = 32;
    let y = window.innerHeight - 24;
    let mx = -1;
    let my = -1;
    let moved = false;
    let facing = 1;
    let idle = SLEEP_AFTER;
    let tick = 0;
    // asleep on the name until the pointer comes close (home page only)
    let perched = perchPoint() !== null;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      moved = true;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const draw = (frame: Frame) => {
      node.style.backgroundImage = sprites[frame];
      node.style.transform = `translate3d(${x - PET_W / 2}px, ${y - PET_H}px, 0) scaleX(${facing})`;
      node.dataset.frame = frame;
    };

    const step = () => {
      tick++;

      if (perched) {
        const p = perchPoint();
        if (!p) {
          perched = false;
        } else {
          x = p.x;
          y = p.y;
          if (moved && Math.hypot(mx - x, my - y) < WAKE) {
            perched = false;
            idle = 0;
            draw("sit"); // a beat awake before it runs
            return;
          }
          draw("sleep");
          return;
        }
      }

      if (!moved) {
        draw("sleep");
        return;
      }

      // aim a little below-left of the pointer so the wolf never covers it
      const dx = mx - 20 - x;
      const dy = my + 28 - y;
      const dist = Math.hypot(dx, dy);

      if (dist < NEAR) {
        idle++;
        draw(idle > SLEEP_AFTER ? "sleep" : "sit");
        return;
      }

      idle = 0;
      const move = Math.min(dist, STEP);
      x += (dx / dist) * move;
      y += (dy / dist) * move;
      if (Math.abs(dx) > 2) facing = dx > 0 ? 1 : -1;
      draw(tick % 2 ? "run1" : "run2");
    };

    step();
    const id = window.setInterval(() => {
      if (!document.hidden) step();
    }, TICK);
    // keep it glued to the letter while scrolling, between ticks
    const onScroll = () => {
      if (perched) step();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearInterval(id);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <div ref={el} className="pixel-pet" aria-hidden />;
}
