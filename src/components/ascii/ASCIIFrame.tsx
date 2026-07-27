"use client";

import { useState } from "react";

interface ASCIIFrameProps {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}

export function ASCIIFrame({ children, className = "", active }: ASCIIFrameProps) {
  const [hovered, setHovered] = useState(false);
  const isActive = active ?? hovered;

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {/* Corners */}
      <span
        aria-hidden="true"
        className="absolute -top-2 -left-2 text-[10px] font-ascii text-[--fg-muted] transition-all duration-200"
        style={{
          opacity: isActive ? 1 : 0,
          transform: isActive ? "scale(1)" : "scale(0.8)",
          color: isActive ? "var(--orange)" : "var(--fg-muted)",
        }}
      >
        ┌
      </span>
      <span
        aria-hidden="true"
        className="absolute -top-2 -right-2 text-[10px] font-ascii text-[--fg-muted] transition-all duration-200"
        style={{
          opacity: isActive ? 1 : 0,
          transform: isActive ? "scale(1)" : "scale(0.8)",
          color: isActive ? "var(--orange)" : "var(--fg-muted)",
        }}
      >
        ┐
      </span>
      <span
        aria-hidden="true"
        className="absolute -bottom-2 -left-2 text-[10px] font-ascii text-[--fg-muted] transition-all duration-200"
        style={{
          opacity: isActive ? 1 : 0,
          transform: isActive ? "scale(1)" : "scale(0.8)",
          color: isActive ? "var(--orange)" : "var(--fg-muted)",
        }}
      >
        └
      </span>
      <span
        aria-hidden="true"
        className="absolute -bottom-2 -right-2 text-[10px] font-ascii text-[--fg-muted] transition-all duration-200"
        style={{
          opacity: isActive ? 1 : 0,
          transform: isActive ? "scale(1)" : "scale(0.8)",
          color: isActive ? "var(--orange)" : "var(--fg-muted)",
        }}
      >
        ┘
      </span>

      {/* Edge dashes */}
      <span
        aria-hidden="true"
        className="absolute -top-2 left-1 right-1 h-px transition-opacity duration-200"
        style={{
          opacity: isActive ? 1 : 0,
          background:
            "repeating-linear-gradient(90deg, var(--border-strong) 0px, var(--border-strong) 4px, transparent 4px, transparent 8px)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-2 left-1 right-1 h-px transition-opacity duration-200"
        style={{
          opacity: isActive ? 1 : 0,
          background:
            "repeating-linear-gradient(90deg, var(--border-strong) 0px, var(--border-strong) 4px, transparent 4px, transparent 8px)",
        }}
      />

      {children}
    </div>
  );
}
