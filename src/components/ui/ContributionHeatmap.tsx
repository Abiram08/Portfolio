import type { ContributionDay } from "@/lib/github";
import { HeatTip } from "./HeatTip";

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

type Cell = ContributionDay | "out";

const DAY_MS = 86_400_000;
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

/** "3 contributions on Dec 4" / "No contributions on Dec 4" */
function tipText({ count, date }: ContributionDay) {
  const day = `${MONTHS[Number(date.slice(5, 7)) - 1]} ${Number(date.slice(8, 10))}`;
  if (!count) return `No contributions on ${day}`;
  return `${count} contribution${count === 1 ? "" : "s"} on ${day}`;
}

export function ContributionHeatmap({ weeks }: Props) {
  const days = weeks.flatMap((w) => w.contributionDays);
  if (!days.length) {
    return <p className="text-sm text-(--fg-muted)">No contribution data yet.</p>;
  }

  // Calendar year from Jan 1 up to today, in Sunday-start week columns.
  // The graph stops at the current week; days before Jan 1 or after today are blank.
  const lastDate = days.reduce((max, d) => (d.date > max ? d.date : max), days[0].date);
  const year = Number(lastDate.slice(0, 4));
  const byDate = new Map(days.map((d) => [d.date, d]));
  const jan1 = Date.UTC(year, 0, 1);
  const today = Date.parse(`${lastDate}T00:00:00Z`);
  const firstSunday = jan1 - new Date(jan1).getUTCDay() * DAY_MS;

  const columns: Cell[][] = [];
  for (let t = firstSunday; t <= today; t += 7 * DAY_MS) {
    columns.push(
      DAYS.map((d) => {
        const at = t + d * DAY_MS;
        if (at < jan1 || at > today) return "out";
        const date = iso(at);
        return byDate.get(date) ?? { date, count: 0, level: "NONE" };
      }),
    );
  }

  const total = days.reduce((sum, d) => (d.date.startsWith(`${year}-`) ? sum + d.count : sum), 0);

  // Each month is labelled on the week column that holds its 1st.
  const monthLabels = columns.map((col) => {
    const first = col.find((c) => typeof c === "object" && c.date.endsWith("-01"));
    return typeof first === "object" ? MONTHS[Number(first.date.slice(5, 7)) - 1] : "";
  });

  const label = `${total} contributions in ${year}`;

  return (
    <div className="w-full min-w-0">
      <p className="section-label" data-tone="red">Contributions</p>
      <p className="hm-total">
        <span>{total.toLocaleString()}</span> contributions in {year}
      </p>

      {/* Fixed-size cells; the year so far scrolls sideways from January. */}
      <HeatTip>
      <div className="hm-scroll">
      <div className="hm" role="img" aria-label={label}>
        <div className="hm-row" aria-hidden>
          {monthLabels.map((m, wi) => (
            <span key={wi} className="hm-month">
              {m}
            </span>
          ))}
        </div>

        {DAYS.map((d) => (
          <div key={d} className="hm-row" aria-hidden>
            {columns.map((col, wi) => {
              const c = col[d];
              if (c === "out") return <i key={wi} className="hm-cell hm-empty" />;
              return <i key={wi} className="hm-cell" data-l={LEVEL[c.level]} data-tip={tipText(c)} />;
            })}
          </div>
        ))}
      </div>
      </div>
      </HeatTip>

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
