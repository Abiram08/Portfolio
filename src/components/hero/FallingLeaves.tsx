"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMemo } from "react";

/**
 * Petals for a two-tree header (trees on left & right).
 * Image is never edited — Motion overlay only.
 *
 * - Spawn from left canopy OR right canopy
 * - Drift / float toward center and across
 * - Soft spin + flutter
 */

type Side = "left" | "right";

type Petal = {
  id: number;
  side: Side;
  startX: number;
  endX: number;
  startY: number;
  midY: number;
  endY: number;
  size: number;
  delay: number;
  duration: number;
  spin: number;
  opacity: number;
  color: string;
};

const COLORS = [
  "#ffe4f0",
  "#ffd0e6",
  "#ffb8d9",
  "#f9a8d4",
  "#fbcfe8",
  "#fda4af",
  "#fecdd3",
  "#fff0f5",
];

function buildPetals(): Petal[] {
  const out: Petal[] = [];

  // LEFT tree → float right into the open center
  for (let i = 0; i < 14; i++) {
    const s = i * 17 + 3;
    out.push({
      id: i,
      side: "left",
      startX: 1 + (s % 16),
      endX: 42 + (s % 48),
      startY: 6 + (s % 50),
      midY: 12 + ((s * 3) % 48),
      endY: 28 + ((s * 5) % 52),
      size: 8 + (s % 9),
      delay: i * 0.5 + (s % 4) * 0.08,
      duration: 7 + (s % 6) * 0.55,
      spin: 120 + (s % 200),
      opacity: 0.55 + (s % 40) / 100,
      color: COLORS[s % COLORS.length],
    });
  }

  // RIGHT tree → float left into the open center
  for (let i = 0; i < 14; i++) {
    const s = i * 19 + 7;
    out.push({
      id: 100 + i,
      side: "right",
      startX: 83 + (s % 15),
      endX: 8 + (s % 42),
      startY: 8 + (s % 48),
      midY: 14 + ((s * 2) % 46),
      endY: 30 + ((s * 4) % 48),
      size: 8 + (s % 9),
      delay: 0.25 + i * 0.5 + (s % 3) * 0.1,
      duration: 7.2 + (s % 5) * 0.6,
      spin: -(130 + (s % 190)),
      opacity: 0.55 + (s % 38) / 100,
      color: COLORS[(s + 2) % COLORS.length],
    });
  }

  // Slow hang near each canopy, then drop/float out
  for (let i = 0; i < 8; i++) {
    const s = i * 13 + 29;
    const left = i % 2 === 0;
    const baseX = left ? 5 + (s % 12) : 84 + (s % 12);
    out.push({
      id: 200 + i,
      side: left ? "left" : "right",
      startX: baseX,
      endX: baseX + (left ? 10 + (s % 8) : -(10 + (s % 8))),
      startY: 4 + (s % 30),
      midY: 22 + (s % 36),
      endY: 60 + (s % 30),
      size: 7 + (s % 7),
      delay: i * 0.85,
      duration: 9.5 + (s % 5),
      spin: (left ? 1 : -1) * (70 + (s % 90)),
      opacity: 0.42 + (s % 28) / 100,
      color: COLORS[(s + 1) % COLORS.length],
    });
  }

  return out;
}

function PetalSvg({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size * 0.9}
      viewBox="0 0 20 18"
      fill={color}
      aria-hidden
      style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.3))" }}
    >
      <path d="M10 1c2.2 2.8 7 5.2 7 9.2 0 3.2-2.8 5.8-7 7.3-4.2-1.5-7-4.1-7-7.3C3 6.2 7.8 3.8 10 1z" />
      <ellipse
        cx="10"
        cy="11"
        rx="1"
        ry="2.5"
        fill="rgba(255,255,255,0.28)"
      />
    </svg>
  );
}

export function FallingLeaves() {
  const reduced = useReducedMotion();
  const petals = useMemo(() => buildPetals(), []);

  if (reduced) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-[2]"
      aria-hidden
    >
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ width: p.size, height: p.size }}
          initial={{
            left: `${p.startX}%`,
            top: `${p.startY}%`,
            rotate: p.side === "left" ? -20 : 20,
            opacity: 0,
            scale: 0.7,
          }}
          animate={{
            left: [
              `${p.startX}%`,
              `${(p.startX + p.endX) / 2}%`,
              `${p.endX}%`,
            ],
            top: [`${p.startY}%`, `${p.midY}%`, `${p.endY}%`],
            rotate: [p.side === "left" ? -20 : 20, p.spin * 0.4, p.spin],
            opacity: [0, p.opacity, p.opacity * 0.9, 0],
            scale: [0.7, 1, 0.95, 0.8],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.15, 0.75, 1],
            repeatDelay: 0.35 + (p.id % 5) * 0.18,
          }}
        >
          <motion.div
            animate={{
              y: [0, -5, 4, -2, 0],
              x: [0, 3, -4, 2, 0],
            }}
            transition={{
              duration: 2.4 + (p.id % 4) * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <PetalSvg size={p.size} color={p.color} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
