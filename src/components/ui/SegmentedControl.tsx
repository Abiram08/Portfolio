"use client";

import { useLayoutEffect, useRef, useState } from "react";

export type Segment<T extends string> = { id: T; label: string; count?: number };

/**
 * Tabs with a sliding indicator. The indicator uses a CSS transition (not
 * keyframes) so rapid switching retargets smoothly instead of restarting.
 * No transition on first paint, so it doesn't slide in from 0 on load.
 */
export function SegmentedControl<T extends string>({
  items,
  value,
  onChange,
  label,
  controls,
}: {
  items: Segment<T>[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  controls?: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const list = listRef.current;
    const el = list?.querySelector<HTMLButtonElement>(`[data-id="${value}"]`);
    if (!list || !el) return;
    const measure = () => setBox({ x: el.offsetLeft, w: el.offsetWidth });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [value, items]);

  useLayoutEffect(() => {
    if (box && !ready) requestAnimationFrame(() => setReady(true));
  }, [box, ready]);

  const enabled = items.filter((i) => i.count !== 0);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = enabled.findIndex((it) => it.id === value);
    const next = enabled[(i + (e.key === "ArrowRight" ? 1 : -1) + enabled.length) % enabled.length];
    onChange(next.id);
    listRef.current?.querySelector<HTMLButtonElement>(`[data-id="${next.id}"]`)?.focus();
  };

  return (
    <div ref={listRef} className="seg" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {box && (
        <span
          aria-hidden
          className="seg-indicator"
          data-ready={ready ? "" : undefined}
          style={{ width: box.w, transform: `translateX(${box.x}px)` }}
        />
      )}
      {items.map((item) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            data-id={item.id}
            aria-selected={selected}
            aria-controls={controls}
            tabIndex={selected ? 0 : -1}
            disabled={item.count === 0}
            className="seg-item"
            onClick={() => onChange(item.id)}
          >
            {item.label}
            {item.count !== undefined && <span className="seg-count">{item.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
