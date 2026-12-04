"use client";

import { useEffect, useRef, useState } from "react";

type Tip = { text: string; x: number; y: number };

/**
 * One shared `.tech-tooltip` for the whole contribution graph. Cells carry
 * `data-tip`; the tip is fixed-positioned over the hovered cell so the
 * sideways scroller can't clip it. Moving between cells keeps it open, so
 * only the first open waits (same feel as TipRow).
 */
export function HeatTip({ children }: { children: React.ReactNode }) {
  const [tip, setTip] = useState<Tip | null>(null);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const show = (target: EventTarget | null) => {
    const cell = (target as HTMLElement | null)?.closest?.<HTMLElement>("[data-tip]");
    if (!cell) return false;
    const r = cell.getBoundingClientRect();
    setTip({ text: cell.dataset.tip ?? "", x: r.left + r.width / 2, y: r.top });
    setOpen(true);
    return true;
  };

  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (event.type === "pointerdown" && root.current?.contains(event.target as Node)) return;
      setOpen(false);
    };
    // The tip is fixed, so any scroll would leave it floating off its cell.
    window.addEventListener("scroll", close, { capture: true, passive: true });
    window.addEventListener("pointerdown", close);
    return () => {
      window.removeEventListener("scroll", close, { capture: true });
      window.removeEventListener("pointerdown", close);
    };
  }, [open]);

  return (
    <div
      ref={root}
      onPointerOver={(e) => {
        if (e.pointerType !== "touch" && !show(e.target)) setOpen(false);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") setOpen(false);
      }}
      onClick={(e) => {
        if (!show(e.target)) setOpen(false);
      }}
    >
      {children}
      <span
        className="tech-tooltip hm-tip"
        role="tooltip"
        aria-hidden={!open}
        data-open={open ? "" : undefined}
        style={tip ? { left: tip.x, top: tip.y } : undefined}
      >
        {tip?.text}
      </span>
    </div>
  );
}
