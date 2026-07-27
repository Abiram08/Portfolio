export type DayLog = {
  /** Day number in the 150-day grind (1–150) */
  day: number;
  items: string[];
};

/** 150 days of grind — starts Aug 1, 2026. Add a row per day you log. */
export const GRIND_START = "2026-08-01";
export const TOTAL_DAYS = 150;

export const DAY_LOGS: DayLog[] = [
  // Example (remove when you start for real):
  // { day: 1, items: ["First day. Set the bar."] },
];

/** Bump this when you publish a meaningful site update. */
export const LAST_UPDATED = {
  by: "Abi",
  at: "2026-07-26T12:00:00+05:30",
  email: "nellaiabiram08@gmail.com",
} as const;

export function dateForDay(day: number): string {
  const d = new Date(`${GRIND_START}T12:00:00`);
  d.setDate(d.getDate() + (day - 1));
  return d.toISOString().slice(0, 10);
}

export function logByDay(day: number): DayLog | undefined {
  return DAY_LOGS.find((l) => l.day === day);
}
