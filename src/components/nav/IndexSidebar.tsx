"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "open-source", label: "Open Source" },
  { id: "skills", label: "Skills" },
  { id: "blogs", label: "Blogs" },
  { id: "logs", label: "Logs" },
] as const;

/** Sits in the Zed-style right gutter — light, no chrome. */
export function IndexSidebar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (els.length === 0) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        let bestId = "";
        let best = 0;
        for (const [id, ratio] of ratios) {
          if (ratio > best) {
            best = ratio;
            bestId = id;
          }
        }
        if (bestId && best > 0) setActive(bestId);
      },
      {
        threshold: [0, 0.1, 0.2, 0.35, 0.5, 0.75, 1],
        rootMargin: "-12% 0px -55% 0px",
      },
    );

    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
  };

  return (
    <aside
      className="z-20 hidden flex-col xl:flex"
      style={{
        position: "fixed",
        left: "calc(50% + min(378px, 50vw) + 28px)",
        top: "50%",
        transform: "translateY(-50%)",
        maxWidth: 110,
      }}
      aria-label="On this page"
    >
      <span className="mb-3 block text-[10px] uppercase tracking-[0.2em] text-[--fg-muted]">
        Index
      </span>
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollTo(s.id)}
            className={`flex items-center gap-1.5 py-1 text-left text-xs transition-all duration-150 ${
              isActive
                ? "translate-x-0.5 font-medium text-[--fg]"
                : "text-[--fg-muted] hover:text-[--fg-secondary]"
            }`}
          >
            {isActive && (
              <span className="text-[10px] text-[--fg]" aria-hidden>
                —
              </span>
            )}
            {s.label}
          </button>
        );
      })}
    </aside>
  );
}
