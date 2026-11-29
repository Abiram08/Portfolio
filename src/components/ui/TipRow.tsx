"use client";

import { useEffect, useRef, useState } from "react";

const OPEN_DELAY = 280;

/**
 * After the first tooltip in the row has opened, siblings skip the delay
 * so moving across icons feels immediate.
 */
export function TipRow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [hot, setHot] = useState(false);
  const arm = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const cool = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(
    () => () => {
      clearTimeout(arm.current);
      clearTimeout(cool.current);
    },
    [],
  );

  return (
    <div
      className={`tip-row ${className}`.trim()}
      data-hot={hot ? "" : undefined}
      onMouseOver={(event) => {
        if (!(event.target as HTMLElement).closest?.(".tech-icon")) return;
        clearTimeout(cool.current);
        if (hot || arm.current) return;
        arm.current = setTimeout(() => {
          arm.current = undefined;
          setHot(true);
        }, OPEN_DELAY);
      }}
      onMouseLeave={() => {
        clearTimeout(arm.current);
        arm.current = undefined;
        cool.current = setTimeout(() => setHot(false), 250);
      }}
      onFocus={(event) => {
        if (!(event.target as HTMLElement).closest?.(".tech-icon")) return;
        clearTimeout(cool.current);
        clearTimeout(arm.current);
        arm.current = undefined;
        setHot(true);
      }}
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null;
        if (next && event.currentTarget.contains(next)) return;
        clearTimeout(arm.current);
        arm.current = undefined;
        cool.current = setTimeout(() => setHot(false), 250);
      }}
    >
      {children}
    </div>
  );
}
