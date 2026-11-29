import { SectionLabel } from "@/components/ui/SectionLabel";
import { fetchAuthoredPRs } from "@/lib/github";
import { STATIC_PRS, type PR } from "@/data/prs";

const USER = "Abiram08";
const LATEST = 3;

type RepoTile = { repo: string; owner: string; name: string; merged: number; open: number; total: number };

/** "7 merged", or what there is when nothing has merged yet. */
function countLabel(t: RepoTile) {
  if (t.merged) return `${t.merged} merged`;
  if (t.open) return `${t.open} open`;
  return `${t.total} ${t.total === 1 ? "PR" : "PRs"}`;
}

/**
 * Open source: one tile per project contributed to (logo, name, merged count),
 * then the latest merged PRs as plain rows.
 */
export async function OpenSourcePRsSection() {
  const live = await fetchAuthoredPRs(USER);
  // Contributions to other people's projects only, newest first.
  const prs = [...(live && live.length ? live : STATIC_PRS)]
    .filter((p) => !p.repo.toLowerCase().startsWith(`${USER.toLowerCase()}/`))
    .sort((a, b) => b.date.localeCompare(a.date));

  if (prs.length === 0) return null;

  const byRepo = new Map<string, PR[]>();
  for (const pr of prs) byRepo.set(pr.repo, [...(byRepo.get(pr.repo) ?? []), pr]);

  const tiles: RepoTile[] = [...byRepo.entries()]
    .map(([repo, list]) => {
      const [owner, name] = repo.split("/");
      return {
        repo,
        owner,
        name,
        merged: list.filter((p) => p.state === "merged").length,
        open: list.filter((p) => p.state === "open").length,
        total: list.length,
      };
    })
    // most merged first, then open work, then everything else
    .sort((a, b) => b.merged - a.merged || b.open - a.open || b.total - a.total);

  const latest = prs.filter((p) => p.state === "merged").slice(0, LATEST);

  return (
    <>
      <SectionLabel tone="blue" as="h2">
        Open source
      </SectionLabel>

      <div id="pull-requests" className="osg">
        <ul className="osg-grid" aria-label="Projects I've contributed to">
          {tiles.map((t, i) => (
            <li key={t.repo} className="stagger-item" style={{ "--i": Math.min(i, 12) } as React.CSSProperties}>
              <a
                href={`https://github.com/${t.repo}/pulls?q=is%3Apr+author%3A${USER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="osg-tile"
                title={t.repo}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://avatars.githubusercontent.com/${t.owner}?s=64`}
                  alt=""
                  width={28}
                  height={28}
                  loading="lazy"
                  decoding="async"
                />
                <span className="osg-text">
                  <span className="osg-name">{t.name}</span>
                  <span className="osg-count">{countLabel(t)}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        {latest.length > 0 && (
          <>
            <p className="osg-label">latest merged</p>
            <ul className="osg-prs">
              {latest.map((pr) => {
                const [owner, name] = pr.repo.split("/");
                const num = pr.url.match(/\/pull\/(\d+)/)?.[1];
                return (
                  <li key={pr.url}>
                    <a href={pr.url} target="_blank" rel="noopener noreferrer" className="osg-pr">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://avatars.githubusercontent.com/${owner}?s=40`}
                        alt=""
                        width={20}
                        height={20}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="osg-pr-title">{pr.title}</span>
                      <span className="osg-pr-meta">
                        {name}
                        {num && ` #${num}`}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </>
  );
}
