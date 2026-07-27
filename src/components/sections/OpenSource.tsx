import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContributionHeatmap } from "@/components/ui/ContributionHeatmap";
import { PRList } from "@/components/ui/PRList";
import { fetchGitHubStats } from "@/lib/github";

export async function OpenSourceSection() {
  const stats = await fetchGitHubStats("Abiram08");
  const hasHeatmap = stats.contributions.weeks.length > 0;

  return (
    <>
      <SectionLabel number="03">Open Source</SectionLabel>
      <h2 className="font-display text-xl font-bold text-[--fg] md:text-2xl">
        Open source
      </h2>

      <div className="mt-8">
        {hasHeatmap ? (
          <ContributionHeatmap
            weeks={stats.contributions.weeks}
            totalContributions={stats.contributions.totalContributions}
            longestStreak={stats.longestStreak}
            currentStreak={stats.currentStreak}
            orgsContributed={stats.orgsContributed}
          />
        ) : (
          <p className="surface px-4 py-5 text-sm text-[--fg-muted]">
            Graph unavailable — add{" "}
            <code className="font-ascii text-[11px]">GITHUB_TOKEN</code> to{" "}
            <code className="font-ascii text-[11px]">.env.local</code>.
          </p>
        )}
      </div>

      <PRList prs={stats.mergedPRs} totalPRs={stats.totalPRs} />
    </>
  );
}
