"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const AVATAR_ASCII = `
    ██████
  ██░░░░░░██
 ██░░████░░██
██░░██  ██░░██
██░░██  ██░░██
 ██░░████░░██
  ██░░░░░░██
    ██████
`.trim();

interface ASCIIAvatarProps {
  src: string;
  alt: string;
  className?: string;
}

export function ASCIIAvatar({ src, alt, className = "" }: ASCIIAvatarProps) {
  const [hovered, setHovered] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden shrink-0 rounded-2xl border border-[--border] bg-[--bg-card] ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      role="img"
      aria-label={alt}
    >
      {!error ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? "scale(1.05)" : "scale(1)" }}
          onError={() => setError(true)}
        />
      ) : (
        <div className="w-full h-full bg-[--bg-elevated]" />
      )}

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex items-center justify-center bg-[--bg]/85 backdrop-blur-[2px]"
            aria-hidden="true"
          >
            <pre
              className="font-ascii text-[6px] sm:text-[7px] leading-[1.05] text-[--orange]"
              style={{ textShadow: "0 0 10px var(--ascii-glow)" }}
            >
              {AVATAR_ASCII}
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
