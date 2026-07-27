"use client";

import { useState, useEffect } from "react";
import { getOrdinal } from "@/lib/utils";

export function VisitorsSection() {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/visitor")
      .then((r) => r.json())
      .then((d) => setVisitorCount(typeof d.count === "number" ? d.count : null))
      .catch(() => setVisitorCount(null));
  }, []);

  return (
    <section
      id="visitors"
      className="px-6 py-16 flex flex-col items-center text-center"
    >
      <p className="text-[10px] uppercase tracking-[0.2em] text-[--fg-muted] mb-3">
        Visitors
      </p>
      {visitorCount === null ? (
        <p className="text-sm text-[--fg-muted]">—</p>
      ) : (
        <p className="text-sm md:text-base text-[--fg-secondary] leading-relaxed">
          You&apos;re the{" "}
          <strong className="text-[--fg] text-xl font-display font-semibold tabular-nums">
            {visitorCount.toLocaleString()}
            <sup className="text-[11px] text-[--fg-muted] font-normal ml-0.5">
              {getOrdinal(visitorCount)}
            </sup>
          </strong>{" "}
          visitor. No prize, just vibes.
        </p>
      )}
    </section>
  );
}
