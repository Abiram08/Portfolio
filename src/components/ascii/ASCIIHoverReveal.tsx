"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface ASCIIHoverRevealProps {
  children: React.ReactNode;
  ascii: string;
  className?: string;
  align?: "center" | "bottom" | "top";
}

export function ASCIIHoverReveal({
  children,
  ascii,
  className = "",
  align = "center",
}: ASCIIHoverRevealProps) {
  const [hovered, setHovered] = useState(false);

  const alignClass =
    align === "center"
      ? "items-center justify-center"
      : align === "bottom"
        ? "items-end justify-center pb-4"
        : "items-start justify-center pt-4";

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {children}

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className={`absolute inset-0 flex ${alignClass} bg-[--bg]/90 backdrop-blur-sm z-10`}
          >
            <pre
              className="font-ascii text-[8px] sm:text-[9px] leading-[1.1] text-[--orange] text-center p-4"
              style={{
                textShadow: "0 0 12px var(--ascii-glow)",
                whiteSpace: "pre",
              }}
              aria-hidden="true"
            >
              {ascii}
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
