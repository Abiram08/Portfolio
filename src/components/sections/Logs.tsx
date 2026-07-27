"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import {
  TOTAL_DAYS,
  dateForDay,
  logByDay,
  DAY_LOGS,
} from "@/data/logs";
import { SectionLabel } from "@/components/ui/SectionLabel";

const WINDOW = 48;

function formatLogDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`);
  return d
    .toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();
}

function defaultDay(): number {
  if (DAY_LOGS.length === 0) return 1;
  return Math.max(...DAY_LOGS.map((l) => l.day));
}

export function LogsSection() {
  const [day, setDay] = useState(defaultDay);
  const current = logByDay(day);
  const items = current?.items ?? [];
  const maxTasks = useMemo(
    () => Math.max(1, ...DAY_LOGS.map((l) => l.items.length), 1),
    [],
  );

  const canPrev = day > 1;
  const canNext = day < TOTAL_DAYS;

  const windowDays = useMemo(() => {
    let start = day - Math.floor(WINDOW / 2);
    let end = start + WINDOW - 1;
    if (start < 1) {
      start = 1;
      end = Math.min(TOTAL_DAYS, WINDOW);
    }
    if (end > TOTAL_DAYS) {
      end = TOTAL_DAYS;
      start = Math.max(1, TOTAL_DAYS - WINDOW + 1);
    }
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }, [day]);

  return (
    <>
      <SectionLabel number="06">Logs</SectionLabel>
      <h2 className="font-display text-xl font-bold text-[--fg] md:text-2xl">
        Logs
      </h2>

      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={day}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
          >
            <p className="text-sm font-semibold text-[--fg]">
              Grind Log #{String(day).padStart(3, "0")}
            </p>

            {items.length > 0 ? (
              <ul className="mt-4 space-y-2.5">
                {items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[--fg-secondary]"
                  >
                    <span
                      className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                      style={{ color: "var(--orange)" }}
                      aria-hidden
                    >
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-[--fg-muted]">
                No entry yet. Day {day} of {TOTAL_DAYS}.
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex items-center justify-between gap-3">
          <button
            type="button"
            aria-label="Previous day"
            disabled={!canPrev}
            onClick={() => setDay((d) => Math.max(1, d - 1))}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[--line] text-[--fg-muted] transition-colors hover:border-[--border-hover] hover:text-[--fg] disabled:pointer-events-none disabled:opacity-25"
          >
            <ChevronLeft size={15} />
          </button>

          <p className="font-mono text-[11px] tracking-[0.16em] text-[--fg-muted]">
            {formatLogDate(dateForDay(day))}
          </p>

          <button
            type="button"
            aria-label="Next day"
            disabled={!canNext}
            onClick={() => setDay((d) => Math.min(TOTAL_DAYS, d + 1))}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[--line] text-[--fg-muted] transition-colors hover:border-[--border-hover] hover:text-[--fg] disabled:pointer-events-none disabled:opacity-25"
          >
            <ChevronRight size={15} />
          </button>
        </div>

        <div
          className="mt-6 flex h-[72px] items-end justify-center gap-[3px] overflow-hidden"
          role="listbox"
          aria-label="Grind timeline"
        >
          {windowDays.map((d) => {
            const log = logByDay(d);
            const count = log?.items.length ?? 0;
            const active = d === day;
            const done = count > 0;

            if (!done) {
              return (
                <button
                  key={d}
                  type="button"
                  role="option"
                  aria-selected={active}
                  aria-label={`Day ${d}, no entry`}
                  onClick={() => setDay(d)}
                  className="flex h-full w-[5px] shrink-0 items-end justify-center sm:w-1.5"
                >
                  <span
                    className="mb-0.5 block rounded-full transition-colors duration-150"
                    style={{
                      width: 3,
                      height: 3,
                      background: active
                        ? "var(--orange)"
                        : "var(--fg-muted)",
                      opacity: active ? 1 : 0.45,
                    }}
                  />
                </button>
              );
            }

            const h = Math.max(10, (count / maxTasks) * 64);
            return (
              <button
                key={d}
                type="button"
                role="option"
                aria-selected={active}
                aria-label={`Day ${d}, ${count} tasks`}
                onClick={() => setDay(d)}
                className="flex h-full w-[5px] shrink-0 items-end justify-center sm:w-1.5"
              >
                <span
                  className="w-[3px] rounded-[1px] transition-colors duration-150 sm:w-1"
                  style={{
                    height: h,
                    background: active ? "var(--orange)" : "var(--fg-muted)",
                    opacity: active ? 1 : 0.55,
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
