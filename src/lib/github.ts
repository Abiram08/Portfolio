const GITHUB_GRAPHQL = "https://api.github.com/graphql";
const GITHUB_REST = "https://api.github.com";

export type ContributionDay = {
  count: number;
  level:
    | "NONE"
    | "FIRST_QUARTILE"
    | "SECOND_QUARTILE"
    | "THIRD_QUARTILE"
    | "FOURTH_QUARTILE";
  date: string;
};

export type ContributionWeek = {
  contributionDays: ContributionDay[];
};

export type ContributionData = {
  totalContributions: number;
  weeks: ContributionWeek[];
};

export type MergedPR = {
  title: string;
  url: string;
  repo: string;
  closedAt: string;
  state: "open" | "merged" | "closed";
};

export type GitHubStats = {
  contributions: ContributionData;
  mergedPRs: MergedPR[];
  totalPRs: number;
  longestStreak: number;
  currentStreak: number;
  orgsContributed: number;
};

const CONTRIBUTION_QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              contributionLevel
              date
            }
          }
        }
      }
    }
  }
`;

type GraphQLDay = {
  contributionCount: number;
  contributionLevel: ContributionDay["level"];
  date: string;
};

type GraphQLWeek = {
  contributionDays: GraphQLDay[];
};

function authHeaders(token?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function extractOwnerRepo(url: string): string {
  return url.replace("https://api.github.com/repos/", "");
}

function mapWeeks(raw: GraphQLWeek[]): ContributionWeek[] {
  return (raw ?? []).map((week) => ({
    contributionDays: (week.contributionDays ?? []).map((d) => ({
      count: d.contributionCount ?? 0,
      level: d.contributionLevel ?? "NONE",
      date: d.date,
    })),
  }));
}

function calculateStreaks(weeks: ContributionWeek[]): {
  currentStreak: number;
  longestStreak: number;
} {
  const days: ContributionDay[] = weeks.flatMap((w) => w.contributionDays);
  let currentStreak = 0;
  let longestStreak = 0;
  let streak = 0;

  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      streak++;
      currentStreak = streak;
    } else {
      if (i === days.length - 1) continue;
      break;
    }
  }

  streak = 0;
  for (const day of days) {
    if (day.count > 0) {
      streak++;
      longestStreak = Math.max(longestStreak, streak);
    } else {
      streak = 0;
    }
  }

  return { currentStreak, longestStreak };
}

function emptyStats(): GitHubStats {
  return {
    contributions: { totalContributions: 0, weeks: [] },
    mergedPRs: [],
    totalPRs: 0,
    longestStreak: 0,
    currentStreak: 0,
    orgsContributed: 0,
  };
}

/**
 * Server-only. Uses GITHUB_TOKEN for:
 * 1) GraphQL contribution calendar
 * 2) REST search for all PRs authored by the user
 */
export async function fetchGitHubStats(username: string): Promise<GitHubStats> {
  const token = process.env.GITHUB_TOKEN?.trim();

  // ——— Contributions (GraphQL) ———
  let contributions: ContributionData = {
    totalContributions: 0,
    weeks: [],
  };

  try {
    const graphqlResponse = await fetch(GITHUB_GRAPHQL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(token),
      },
      body: JSON.stringify({
        query: CONTRIBUTION_QUERY,
        variables: { login: username },
      }),
      next: { revalidate: 1800 },
    });

    if (graphqlResponse.ok) {
      const graphqlData = await graphqlResponse.json();
      if (graphqlData.errors) {
        console.error("[github] GraphQL errors:", graphqlData.errors);
      } else {
        const calendar =
          graphqlData.data?.user?.contributionsCollection
            ?.contributionCalendar;
        if (calendar) {
          contributions = {
            totalContributions: calendar.totalContributions ?? 0,
            weeks: mapWeeks(calendar.weeks ?? []),
          };
        }
      }
    } else {
      console.error(
        "[github] GraphQL HTTP",
        graphqlResponse.status,
        await graphqlResponse.text(),
      );
    }
  } catch (e) {
    console.error("[github] GraphQL fetch failed", e);
  }

  const { currentStreak, longestStreak } = calculateStreaks(
    contributions.weeks,
  );

  // ——— PRs (same token, REST search) ———
  // Pull recent PRs by this author (open + merged + closed) so the list
  // reflects real work, not a static file.
  let mergedPRs: MergedPR[] = [];
  let totalPRs = 0;
  let orgsContributed = 0;

  try {
    // Primary: all PRs authored by user, newest first
    const prUrl = `${GITHUB_REST}/search/issues?q=${encodeURIComponent(
      `author:${username} type:pr`,
    )}&sort=updated&order=desc&per_page=30`;

    const prResponse = await fetch(prUrl, {
      headers: authHeaders(token),
      next: { revalidate: 1800 },
    });

    if (prResponse.ok) {
      const prData = await prResponse.json();
      totalPRs = prData.total_count ?? 0;

      mergedPRs = (prData.items ?? []).map(
        (pr: {
          title: string;
          html_url: string;
          repository_url: string;
          closed_at: string | null;
          pull_request?: { merged_at: string | null };
          state: string;
        }) => {
          const merged = Boolean(pr.pull_request?.merged_at);
          let state: MergedPR["state"] = "open";
          if (merged) state = "merged";
          else if (pr.state === "closed") state = "closed";

          return {
            title: pr.title,
            url: pr.html_url,
            repo: extractOwnerRepo(pr.repository_url),
            closedAt: pr.pull_request?.merged_at ?? pr.closed_at ?? "",
            state,
          };
        },
      );

      const orgs = new Set(
        mergedPRs.map((pr) => pr.repo.split("/")[0]).filter(Boolean),
      );
      orgsContributed = orgs.size;
    } else {
      console.error(
        "[github] PR search HTTP",
        prResponse.status,
        await prResponse.text(),
      );

      // Fallback: only merged PRs
      const mergedUrl = `${GITHUB_REST}/search/issues?q=${encodeURIComponent(
        `author:${username} type:pr is:merged`,
      )}&sort=updated&order=desc&per_page=30`;

      const fallback = await fetch(mergedUrl, {
        headers: authHeaders(token),
        next: { revalidate: 1800 },
      });

      if (fallback.ok) {
        const prData = await fallback.json();
        totalPRs = prData.total_count ?? 0;
        mergedPRs = (prData.items ?? []).map(
          (pr: {
            title: string;
            html_url: string;
            repository_url: string;
            closed_at: string | null;
          }) => ({
            title: pr.title,
            url: pr.html_url,
            repo: extractOwnerRepo(pr.repository_url),
            closedAt: pr.closed_at ?? "",
            state: "merged" as const,
          }),
        );
        orgsContributed = new Set(
          mergedPRs.map((pr) => pr.repo.split("/")[0]),
        ).size;
      }
    }
  } catch (e) {
    console.error("[github] PR search failed", e);
  }

  if (!contributions.weeks.length && !mergedPRs.length) {
    return emptyStats();
  }

  return {
    contributions,
    mergedPRs,
    totalPRs,
    longestStreak,
    currentStreak,
    orgsContributed,
  };
}
