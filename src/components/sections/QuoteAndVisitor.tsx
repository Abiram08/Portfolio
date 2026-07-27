"use client";

import { useState, useEffect } from "react";
import { getOrdinal } from "@/lib/utils";

export function QuoteAndVisitor() {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  useEffect(() => {
    const seen = localStorage.getItem("portfolio_visited");
    const endpoint = seen ? "/api/visitor" : "/api/visitor?register=true";
    fetch(endpoint)
      .then((r) => r.json())
      .then((d) => {
        if (typeof d.count === "number") {
          setVisitorCount(d.count);
          if (!seen) localStorage.setItem("portfolio_visited", "true");
        } else {
          setVisitorCount(null);
        }
      })
      .catch(() => setVisitorCount(null));
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 md:divide-x md:divide-[--line]">
      <div className="flex flex-col justify-center py-2 md:pr-8">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[--fg-muted]">
          <span className="mr-2 font-mono tabular-nums opacity-50">#7</span>Quote
        </p>
        <blockquote className="mt-3 font-display text-lg leading-snug text-[--fg] sm:text-xl">
          &ldquo;Obsession beats talent.&rdquo;
        </blockquote>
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
            <span className="text-sm font-semibold tabular-nums text-[--fg]">
              {visitorCount.toLocaleString()}
              <sup className="ml-0.5 text-xs font-normal text-[--fg-muted]">
                {getOrdinal(visitorCount)}
              </sup>
            </span>{" "}
            visitor
          </p>
        )}

      </div>
    </div>
  );
}
