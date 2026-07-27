"use client";

import { useState, useEffect } from "react";
import { getOrdinal } from "@/lib/utils";

export function QuoteAndVisitor() {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/visitor")
      .then((r) => r.json())
      .then((d) =>
        setVisitorCount(typeof d.count === "number" ? d.count : null),
      )
      .catch(() => setVisitorCount(null));
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 md:divide-x md:divide-[--line]">
      <div className="flex flex-col justify-center py-2 md:pr-8">
        <blockquote className="font-display text-lg leading-snug text-[--fg] sm:text-xl">
          Obsession eclipses talent, every single time.
        </blockquote>
        <cite className="mt-4 block text-[11px] not-italic uppercase tracking-[0.14em] text-[--fg-muted]">
          unknown
        </cite>
      </div>

      <div
        className="my-8 h-px w-full md:hidden"
        style={{ background: "var(--line)" }}
        aria-hidden
      />

      <div
        id="visitors"
        className="flex flex-col items-center justify-center py-4 text-center md:pl-8"
      >
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[--fg-muted]">
          Visitors
        </p>
        {visitorCount === null ? (
          <p className="text-sm text-[--fg-muted]">You are the — visitor</p>
        ) : (
          <p className="text-sm text-[--fg-secondary]">
            You are the{" "}
            <span className="font-display text-2xl font-semibold tabular-nums text-[--fg]">
              {visitorCount.toLocaleString()}
              <sup className="ml-0.5 text-xs font-normal text-[--fg-muted]">
                {getOrdinal(visitorCount)}
              </sup>
            </span>{" "}
            visitor
          </p>
        )}
        <p className="mt-1.5 text-xs text-[--fg-muted]">No prize, just vibes.</p>
      </div>
    </div>
  );
}
