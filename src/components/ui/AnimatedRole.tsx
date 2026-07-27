"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const ROLES = [
  "Frontend Engineer",
  "Open Source",
  "Design Engineer (Learning)",
  "Software Engineer",
] as const;

export function AnimatedRole() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % ROLES.length),
      2800,
    );
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <div
      className="relative h-5 overflow-hidden"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={ROLES[index]}
          className="absolute inset-0 text-[12px] text-[--fg-muted] sm:text-[13px]"
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: [0.25, 1, 0.5, 1] }}
        >
          {ROLES[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
