"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

/* Keep every string short — must fit on ONE line at text-xs */
const ROLES = [
  "Design Engineer",
  "SDE · Open Source",
  "Indie Builder",
  "CLI Tooling",
  "Tamil Nadu, India",
];

/** Blinking block cursor — respects prefers-reduced-motion */
function Cursor() {
  const reduced = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className="ml-0.5 inline-block font-mono text-[--blue]"
      animate={reduced ? {} : { opacity: [1, 0, 1] }}
      transition={{ duration: 1, repeat: Infinity, ease: "steps(1)" }}
    >
      ▋
    </motion.span>
  );
}

export function FadeRole() {
  const [idx, setIdx] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % ROLES.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="flex items-center mt-1 overflow-hidden"
      style={{ height: "1.35rem" }}
      aria-live="polite"
      aria-atomic="true"
    >
      {/* terminal prompt glyph */}
      <span
        className="text-[--blue] font-mono text-xs mr-1.5 shrink-0 select-none"
        aria-hidden="true"
      >
        ›
      </span>

      <div
        className="relative flex-1 overflow-hidden"
        style={{ height: "1.35rem" }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={idx}
            className="absolute inset-0 flex items-center text-xs font-mono text-[--fg-secondary] whitespace-nowrap"
            initial={reduced ? {} : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? {} : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {ROLES[idx]}
          </motion.span>
        </AnimatePresence>
      </div>

      <Cursor />
    </div>
  );
}
