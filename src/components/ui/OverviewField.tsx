export function OverviewField({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div className="flex items-center gap-2">
      <Icon className="w-4 h-4 shrink-0" style={{ color: 'var(--blue-50)' }} />
      <span className="text-xs text-[--fg-muted]">{label}</span>
      <span className="text-xs text-[--fg]">{value}</span>
    </div>
  )

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('mailto') ? undefined : '_blank'}
        rel="noopener noreferrer"
        className="hover:opacity-80 transition-opacity"
      >
        {content}
      </a>
    )
  }

  return <div>{content}</div>
}
