"use client";

import { useState, useCallback, useRef, useEffect } from "react";

const DEFAULT_CHARS =
  " ░▒▓█▄▀┌┐└┘│─├┤┬┴┼<>/\\=+*^~!?@#$%&";

function scrambleText(
  text: string,
  progress: number,
  chars: string,
  seed: number,
): string {
  return text
    .split("")
    .map((char, i) => {
      if (char === " ") return " ";
      const revealAt = i / Math.max(text.length, 1);
      if (progress > revealAt) return char;
      const randIndex = Math.floor(
        Math.abs(Math.sin(seed + i * 12.9898 + progress * 43758.5453) * 10000) %
          chars.length,
      );
      return chars[randIndex];
    })
    .join("");
}

interface ASCIITextProps {
  children: string;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "h4" | "a" | "strong" | "em";
  chars?: string;
  duration?: number;
  trigger?: "hover" | "mount" | "always";
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
}

export function ASCIIText({
  children,
  className = "",
  as: Component = "span",
  chars = DEFAULT_CHARS,
  duration = 500,
  trigger = "hover",
  ...props
}: ASCIITextProps) {
  const [display, setDisplay] = useState(children);
  const [isHovering, setIsHovering] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  const animate = useCallback(
    (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setDisplay(scrambleText(children, eased, chars, startRef.current));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setDisplay(children);
        rafRef.current = null;
        startRef.current = 0;
      }
    },
    [children, chars, duration],
  );

  const startAnimation = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    startRef.current = 0;
    rafRef.current = requestAnimationFrame(animate);
  }, [animate]);

  useEffect(() => {
    if (trigger === "mount") {
      startAnimation();
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [trigger, startAnimation]);

  const handleEnter = () => {
    if (trigger === "hover") {
      setIsHovering(true);
      startAnimation();
    }
  };

  const handleLeave = () => {
    setIsHovering(false);
    setDisplay(children);
  };

  return (
    <Component
      className={`inline-block ${className}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      data-ascii-active={isHovering}
      {...props}
    >
      {display}
    </Component>
  );
}
