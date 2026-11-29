import type { ContributionDay } from "@/lib/github";

/**
 * Server component: static markup only. It used to be a client component,
 * which shipped every cell twice (HTML + serialized props) and hydrated
 * 370+ nodes for a chart with no JS behaviour. Colours live in CSS
 * (`.hm-cell[data-l]`), so each cell is a tiny <i>.
 */

type Props = {
  weeks: { contributionDays: ContributionDay[] }[];
  totalContributions: number;
  longestStreak?: number;
  currentStreak?: number;
  orgsContributed?: number;
};

const LEVEL: Record<ContributionDay["level"], number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = [0, 1, 2, 3, 4, 5, 6] as const;

export function ContributionHeatmap({ weeks, totalContributions }: Props) {
  if (!weeks.length) {
    return <p className="text-sm text-(--fg-muted)">No contribution data yet.</p>;
  }

  // Index days once: grid[dayOfWeek][weekIndex]
  const grid = DAYS.map(() => new Array<ContributionDay | null>(weeks.length).fill(null));
  weeks.forEach((week, wi) => {
    for (const day of week.contributionDays) {
      grid[new Date(`${day.date}T00:00:00Z`).getUTCDay()][wi] = day;
    }
  });

  const monthLabels = weeks.map((week, wi) => {
    const day = week.contributionDays[0];
    if (!day) return "";
    const month = new Date(`${day.date}T00:00:00Z`).getUTCMonth();
    const prev = wi > 0 ? weeks[wi - 1]?.contributionDays[0] : null;
    const prevMonth = prev ? new Date(`${prev.date}T00:00:00Z`).getUTCMonth() : -1;
    return month !== prevMonth ? MONTHS[month] : "";
  });

  return (
    <div className="w-full min-w-0">
      <p className="section-label" data-tone="red">Contributions</p>
      <p className="hm-total">
        <span>{totalContributions.toLocaleString()}</span> contributions in the last year
      </p>

      <div className="hm" role="img" aria-label={`${totalContributions} contributions in the last year`}>
        <div className="hm-row" aria-hidden>
          {monthLabels.map((label, wi) => (
            <span key={wi} className="hm-month">
              {label}
            </span>
          ))}
        </div>

        {DAYS.map((d) => (
          <div key={d} className="hm-row" aria-hidden>
            {grid[d].map((day, wi) =>
              day ? (
                <i key={wi} className="hm-cell" data-l={LEVEL[day.level]} title={`${day.count} on ${day.date}`} />
              ) : (
                <i key={wi} className="hm-cell hm-empty" />
              ),
            )}
          </div>
        ))}
      </div>

      <div className="hm-foot">
        <span>
          Activity on{" "}
          <a href="https://github.com/Abiram08" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </span>
        <span className="hm-legend-row" aria-hidden>
          Less
          {[0, 1, 2, 3, 4].map((l) => (
            <i key={l} className="hm-cell hm-legend" data-l={l} />
          ))}
          More
        </span>
      </div>

    </div>
  );
}
