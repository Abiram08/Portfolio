"use client";

import { useState, useEffect } from "react";
import { useReducedMotion } from "motion/react";

const ROLES = [
  "Frontend Engineer",
  "Design Engineer",
  "Open Source Contributor",
  "CLI Tooling Builder",
];

const CHARS = "abcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";

export function ScrambleRole() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [displayed, setDisplayed] = useState(ROLES[0]);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced) return;
    const cycleTimer = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(cycleTimer);
  }, [reduced]);

  useEffect(() => {
    const target = ROLES[roleIndex];
    let frame = 0;
    const totalFrames = 14;

    const scrambleTimer = setInterval(() => {
      frame++;
      if (frame >= totalFrames) {
        setDisplayed(target);
        clearInterval(scrambleTimer);
        return;
      }
      const revealProgress = frame / totalFrames;
      const scrambled = target
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          const charReveal = i / target.length;
          if (revealProgress > charReveal) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");
      setDisplayed(scrambled);
    }, 36);

    return () => clearInterval(scrambleTimer);
  }, [roleIndex]);

  if (!mounted) return <p className="text-xs font-ascii mt-1.5 h-4 text-[--fg-muted]" />;

  return (
    <p className="text-xs font-ascii mt-1.5 min-w-[180px] text-[--fg-muted]">
      {displayed}
      <span aria-hidden="true" className={`ml-0.5 text-[--orange] ${reduced ? '' : 'animate-pulse'}`}>
        ▋
      </span>
    </p>
  );
}
