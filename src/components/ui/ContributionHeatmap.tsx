"use client";

import type { ContributionDay } from "@/lib/github";

type Props = {
  weeks: { contributionDays: ContributionDay[] }[];
  totalContributions: number;
  longestStreak?: number;
  currentStreak?: number;
  orgsContributed?: number;
};

/** Gray-only scale — never orange/blue. */
function cellColor(level: ContributionDay["level"]): string {
  switch (level) {
    case "FOURTH_QUARTILE":
      return "var(--fg)";
    case "THIRD_QUARTILE":
      return "color-mix(in srgb, var(--fg) 58%, transparent)";
    case "SECOND_QUARTILE":
      return "color-mix(in srgb, var(--fg) 36%, transparent)";
    case "FIRST_QUARTILE":
      return "color-mix(in srgb, var(--fg) 18%, transparent)";
    default:
      return "color-mix(in srgb, var(--fg) 6%, transparent)";
  }
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const ROW_LABELS: Record<number, string> = {
  0: "S",
  2: "W",
  4: "F",
};

export function ContributionHeatmap({
  weeks,
  totalContributions,
  longestStreak,
  currentStreak,
  orgsContributed,
}: Props) {
  if (!weeks.length) {
    return (
      <p className="text-sm text-[--fg-muted]">No contribution data yet.</p>
    );
  }

  const hasStats =
    longestStreak !== undefined ||
    currentStreak !== undefined ||
    orgsContributed !== undefined;

  return (
    <div className="w-full min-w-0">
      {hasStats ? (
        <div className="mb-6 flex flex-wrap gap-x-8 gap-y-4">
          {[
            {
              label: "Total Contributions",
              value: totalContributions.toLocaleString(),
            },
            {
              label: "Longest Streak",
              value:
                longestStreak !== undefined ? `${longestStreak}d` : "—",
            },

          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-[10px] uppercase tracking-wide text-[--fg-muted]">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-xl font-semibold tabular-nums text-[--fg]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mb-5">
          <p className="text-[10px] font-medium uppercase tracking-wide text-[--fg-muted]">
            Contributions
          </p>
          <p className="mt-0.5 font-display text-2xl font-semibold tabular-nums text-[--fg]">
            {totalContributions.toLocaleString()}
          </p>
        </div>
      )}

      <div className="w-full min-w-0">
        <div className="mb-1 flex w-full gap-0.5">
          <span className="w-3 shrink-0" aria-hidden />
          <div className="flex min-w-0 flex-1 gap-0.5">
            {weeks.map((week, wi) => {
              const day = week.contributionDays[0];
              if (!day) return <div key={wi} className="min-w-0 flex-1" />;
              const month = new Date(day.date + "T00:00:00").getMonth();
              const prev = wi > 0 ? weeks[wi - 1]?.contributionDays[0] : null;
              const prevMonth = prev
                ? new Date(prev.date + "T00:00:00").getMonth()
                : -1;
              return (
                <div
                  key={wi}
                  className="min-w-0 flex-1 text-[9px] leading-none text-[--fg-muted]"
                >
                  {month !== prevMonth ? MONTHS[month] : ""}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex w-full flex-col gap-0.5">
          {([0, 1, 2, 3, 4, 5, 6] as const).map((dayIndex) => (
            <div key={dayIndex} className="flex w-full items-center gap-0.5">
              <span
                className="w-3 shrink-0 text-right text-[9px] leading-none text-[--fg-muted]"
                aria-hidden={!ROW_LABELS[dayIndex]}
              >
                {ROW_LABELS[dayIndex] ?? ""}
              </span>
              <div className="flex min-w-0 flex-1 gap-0.5">
                {weeks.map((week, wi) => {
                  const day = week.contributionDays[dayIndex];
                  if (!day) {
                    return (
                      <div
                        key={`${wi}-${dayIndex}`}
                        className="aspect-square min-w-0 flex-1"
                      />
                    );
                  }
                  return (
                    <div
                      key={`${wi}-${dayIndex}`}
                      title={`${day.count} on ${day.date}`}
                      className="aspect-square min-w-0 flex-1 origin-center transition-transform duration-100 hover:scale-125"
                      style={{
                        backgroundColor: cellColor(day.level),
                        borderRadius: "50%",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-end gap-1">
          <span className="mr-0.5 text-[9px] text-[--fg-muted]">Less</span>
          {(
            [
              "NONE",
              "FIRST_QUARTILE",
              "SECOND_QUARTILE",
              "THIRD_QUARTILE",
              "FOURTH_QUARTILE",
            ] as const
          ).map((level) => (
            <div
              key={level}
              className="h-2 w-2"
              style={{
                backgroundColor: cellColor(level),
                borderRadius: "50%",
              }}
            />
          ))}
          <span className="ml-0.5 text-[9px] text-[--fg-muted]">More</span>
        </div>
      </div>

      <p className="mt-2 text-[10px] text-[--fg-muted]">
        {totalContributions.toLocaleString()} contributions in the last year
      </p>
    </div>
  );
}
