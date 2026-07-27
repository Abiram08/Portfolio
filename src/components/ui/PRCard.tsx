"use client";

import {
  GitPullRequest,
  GitMerge,
  GitPullRequestClosed,
  ArrowUpRight,
} from "lucide-react";

type PRStatus = "open" | "merged" | "closed";

interface PRCardProps {
  title: string;
  repo: string;
  date: string;
  url: string;
  status: PRStatus;
}

/**
 * Single PR row inside a shared list box.
 * UX: Jakob's Law (GitHub-like row), Fitts (full-row target),
 * Von Restorff (status only via icon weight, not loud color).
 * Tokens only — same structure light/dark.
 */
const STATUS_CONFIG: Record<
  PRStatus,
  { Icon: typeof GitPullRequest; label: string }
> = {
  open: { Icon: GitPullRequest, label: "open" },
  merged: { Icon: GitMerge, label: "merged" },
  closed: { Icon: GitPullRequestClosed, label: "closed" },
};

export function PRCard({ title, repo, date, url, status }: PRCardProps) {
  const { Icon, label } = STATUS_CONFIG[status];
  const isMerged = status === "merged";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-12 items-center gap-2.5 px-3 py-2.5 transition-colors duration-100 hover:bg-[--bg-card-hover] sm:px-3.5"
    >
      <Icon
        size={14}
        strokeWidth={1.75}
        className={`shrink-0 ${isMerged ? "text-[--fg]" : "text-[--fg-muted]"}`}
        aria-hidden
      />

      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-medium leading-snug text-[--fg]">
          {title}
        </p>
        <p className="mt-0.5 truncate text-[10px] text-[--fg-muted]">
          <span className="font-mono">{repo}</span>
          <span className="mx-1 opacity-35">·</span>
          {label}
          {date ? (
            <>
              <span className="mx-1 opacity-35">·</span>
              {date}
            </>
          ) : null}
        </p>
      </div>

      <ArrowUpRight
        size={12}
        className="shrink-0 text-[--fg-muted] opacity-0 transition-opacity duration-100 group-hover:opacity-70"
        aria-hidden
      />
    </a>
  );
}
