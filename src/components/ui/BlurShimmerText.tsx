"use client";

import { useEffect, useState } from "react";

/**
 * Blur Shimmer Text: loops phrases with a horizontal blur wave.
 * - Letters blur in left → right, hold while a light sweep passes over them,
 *   then blur out left → right before the next phrase.
 * - All motion is CSS (transform / opacity / filter / mask) so it stays on
 *   the compositor; JS only swaps the phrase.
 * - Pauses while the tab is hidden; reduced motion shows a static line.
 * - Screen readers get the full list once, not a live-updating ticker.
 */
const HOLD = 2600;
const OUT = 380;

export function BlurShimmerText({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced || phrases.length < 2) return;
    let timer: ReturnType<typeof setTimeout>;
    // Re-check while the tab is hidden instead of advancing unseen.
    const run = (fn: () => void, ms: number) => {
      timer = setTimeout(() => (document.hidden ? run(fn, 500) : fn()), ms);
    };

    if (!leaving) run(() => setLeaving(true), HOLD);
    else
      run(() => {
        setIndex((i) => (i + 1) % phrases.length);
        setLeaving(false);
      }, OUT);

    return () => clearTimeout(timer);
  }, [leaving, reduced, phrases.length]);

  const phrase = phrases[index];

  return (
    <span className="bst">
      <span className="sr-only">{phrases.join(", ")}</span>
      {reduced ? (
        <span aria-hidden>{phrases.slice(0, 3).join(" · ")}</span>
      ) : (
        <span key={phrase} className="bst-word" data-leaving={leaving ? "" : undefined} aria-hidden>
          {Array.from(phrase).map((ch, i) => (
            <span key={i} className="bst-char" style={{ "--i": i } as React.CSSProperties}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
