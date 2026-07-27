export function PullRequestRow({
  title,
  repo,
  date,
  url,
  status,
}: {
  title: string
  repo: string
  date: string
  url: string
  status: "merged" | "open" | "closed"
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block py-3 border-b last:border-0 -mx-2 px-2 rounded-sm transition-colors duration-150 hover:bg-[--blue-10]"
      style={{ borderColor: 'var(--border)' }}
    >
      <p className="text-sm font-medium text-[--fg] leading-snug">
        {title}
      </p>
      <p
        className="text-xs font-mono mt-0.5"
        style={{ color: status === 'merged' ? 'var(--blue-50)' : 'var(--fg-muted)' }}
      >
        {repo} &mdash; {date}
      </p>
    </a>
  )
}
