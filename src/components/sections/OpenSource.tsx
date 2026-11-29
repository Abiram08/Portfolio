import { ContributionHeatmap } from "@/components/ui/ContributionHeatmap";
import { fetchGitHubStats } from "@/lib/github";

export async function OpenSourceSection() {
  const stats = await fetchGitHubStats("Abiram08", { includePRs: false });
  const hasHeatmap = stats.contributions.weeks.length > 0;

  return (
    <div>
      {hasHeatmap ? (
        <ContributionHeatmap
          weeks={stats.contributions.weeks}
          totalContributions={stats.contributions.totalContributions}
          longestStreak={stats.longestStreak}
          currentStreak={stats.currentStreak}
          orgsContributed={stats.orgsContributed}
        />
      ) : (
        <p className="text-sm text-(--fg-muted)">
          Live contribution data is temporarily unavailable. See the{" "}
          <a
            href="https://github.com/Abiram08"
            target="_blank"
            rel="noopener noreferrer"
            className="text-(--fg-secondary) underline underline-offset-2 hover:text-(--fg)"
          >
            GitHub profile
          </a>{" "}
          for the latest work.
        </p>
      )}
    </div>
  );
}
