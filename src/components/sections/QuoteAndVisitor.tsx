"use client";

import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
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
        }
      })
      .catch(() => setVisitorCount(null));
  }, []);

  return (
    <div className="quote-card">
      <figure className="quote-body">
        <Quote size={14} strokeWidth={0} fill="currentColor" className="quote-mark" aria-hidden />
        <div>
          <blockquote>Pressure is a privilege.</blockquote>
        </div>
      </figure>

      <div className="quote-divider" aria-hidden />

      <p id="visitors" className="quote-visitor">
        You are the{" "}
        {visitorCount === null ? (
          <b>—</b>
        ) : (
          <>
            <b>{visitorCount.toLocaleString()}</b>
            <sup>{getOrdinal(visitorCount)}</sup>
          </>
        )}{" "}
        visitor
      </p>
    </div>
  );
}
