"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Collapsible block. Height animates with the grid-rows 0fr → 1fr trick
 * (CSS transition, interruptible), so content of any height opens smoothly
 * without measuring. Collapsed content is `inert` (not focusable / not read).
 */
export function Disclosure({
  summary,
  children,
  defaultOpen = false,
  className = "",
  label,
}: {
  summary: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  /** Accessible name for the toggle when the summary isn't plain text. */
  label?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className={`disc ${className}`.trim()} data-open={open ? "" : undefined}>
      <button
        type="button"
        className="disc-trigger"
        aria-expanded={open}
        aria-controls={id}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="disc-summary">{summary}</span>
        <ChevronDown className="disc-chevron" size={16} strokeWidth={1.75} aria-hidden />
      </button>
      <div id={id} className="disc-panel" inert={!open}>
        <div className="disc-inner">{children}</div>
      </div>
    </div>
  );
}
