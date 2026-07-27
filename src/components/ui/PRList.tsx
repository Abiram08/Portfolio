"use client";

import { useMemo, useState } from "react";
import { GitMerge, GitPullRequest, GitPullRequestClosed } from "lucide-react";
import type { MergedPR } from "@/lib/github";
import { ViewAllButton } from "@/components/ui/ViewAllButton";

type Filter = "merged" | "open" | "closed";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "merged", label: "Merged" },
  { id: "open", label: "Open" },
  { id: "closed", label: "Closed" },
];

const PR_ICONS: Record<Filter, typeof GitMerge> = {
  merged: GitMerge,
  open: GitPullRequest,
  closed: GitPullRequestClosed,
};

const PR_COLORS: Record<Filter, string> = {
  merged: "var(--orange)",
  open: "var(--blue)",
  closed: "var(--fg-muted)",
};

export function PRList({
  prs,
  totalPRs,
  githubUser = "Abiram08",
}: {
  prs: MergedPR[];
  totalPRs: number;
  githubUser?: string;
}) {
  const [filter, setFilter] = useState<Filter>("merged");

  const allForFilter = useMemo(
    () => prs.filter((p) => p.state === filter),
    [prs, filter],
  );
  const visible = allForFilter.slice(0, 4);

  return (
    <div className="mt-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-base font-semibold tracking-tight text-[--fg] sm:text-lg">
          Open Source Contributions
        </h3>

        <div
          className="inline-flex self-start rounded-md border border-[--line] p-0.5 sm:self-auto"
          style={{ background: "var(--bg-card)" }}
          role="tablist"
          aria-label="Filter pull requests"
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className="rounded-md px-3 py-1.5 text-[11px] font-medium transition-colors duration-150"
                style={{
                  color: active ? "var(--fg)" : "var(--fg-muted)",
                  background: active ? "var(--bg-elevated)" : "transparent",
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-5">
        {visible.length === 0 ? (
          <li className="py-10 text-center text-sm text-[--fg-muted]">
            No {filter} PRs yet.
          </li>
        ) : (
          visible.map((pr) => (
            <li key={pr.url}>
              <a
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-md px-3 py-3.5 transition-colors duration-150 hover:bg-[--bg-card]"
              >
                <span className="mt-0.5 shrink-0" style={{ color: PR_COLORS[pr.state] }} aria-hidden>
                  {(() => {
                    const Icon = PR_ICONS[pr.state];
                    return <Icon size={16} strokeWidth={1.75} />;
                  })()}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium leading-snug text-[--fg] transition-colors group-hover:text-[--fg]">
                    {pr.title}
                  </span>
                  <span className="mt-1 block text-xs text-[--fg-muted]">
                    {pr.repo}
                  </span>
                </span>
              </a>
            </li>
          ))
        )}
      </ul>

      <ViewAllButton
        href={`https://github.com/pulls?q=is%3Apr+author%3A${githubUser}`}
        external
      >
        View All
      </ViewAllButton>
    </div>
  );
}
