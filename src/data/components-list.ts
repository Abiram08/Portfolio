import { BarChart2, GitPullRequest, Tag, Sun, User, List, Navigation } from 'lucide-react'

export const COMPONENTS_LIST = [
  {
    slug: 'contribution-heatmap',
    name: 'Contribution Heatmap',
    icon: BarChart2,
    description: 'Circular dot grid showing GitHub contributions over 52 weeks. Blue active cells, M/W/F rows only.',
    isNew: true,
    sourceCode: `export function ContributionHeatmap({ weeks, totalContributions, ... }) {
  return (
    <div>
      <div className="flex gap-8 mb-6">
        {stats.map(stat => (
          <div key={stat.label}>
            <p className="text-[11px] text-[--fg-muted] uppercase tracking-wide">
              {stat.label}
            </p>
            <p className="text-xl font-semibold mt-1" style={{ color: 'var(--blue)' }}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto pb-2">
        <div className="inline-flex flex-col gap-[3px]">
          <div className="flex gap-[3px] ml-[22px] mb-[2px]">
            {/* Month labels */}
          </div>
          {[1, 3, 5].map((dayIndex) => (
            <div key={dayIndex} className="flex gap-[3px] items-center">
              <span className="w-4 text-[10px] ...">{['M','W','F'][...]}</span>
              {weeks.map((week, wi) => {
                const day = week.contributionDays[dayIndex]
                return (
                  <div key={wi}
                    style={{ width: 10, height: 10, borderRadius: '50%',
                      backgroundColor: dotColor(day.level),
                      transition: 'transform 100ms' }}
                    className="hover:scale-[1.6]" />
                )
              })}
            </div>
          ))}
        </div>
      </div>
      <p className="text-[10px] text-[--fg-muted] mt-3">
        {totalContributions} contributions in the last year
      </p>
    </div>
  )
}`,
    usageCode: `import { ContributionHeatmap } from "@/components/ui/ContributionHeatmap"

<ContributionHeatmap
  weeks={data.weeks}
  totalContributions={data.total}
  longestStreak={15}
  currentStreak={3}
  orgsContributed={8}
/>`,
    props: [
      { name: 'weeks', type: 'ContributionWeek[]', default: '—', description: '52 weeks of contribution data from GitHub GraphQL' },
      { name: 'totalContributions', type: 'number', default: '0', description: 'Total contributions in the last year' },
      { name: 'longestStreak', type: 'number', default: '0', description: 'Longest consecutive day streak' },
      { name: 'currentStreak', type: 'number', default: '0', description: 'Current consecutive day streak' },
      { name: 'orgsContributed', type: 'number', default: '0', description: 'Number of organizations contributed to' },
    ],
  },
  {
    slug: 'pull-request-row',
    name: 'Pull Request Row',
    icon: GitPullRequest,
    description: 'Plain-text PR entry with monospace meta. No icons, no status badges.',
    isNew: false,
    sourceCode: `export function PullRequestRow({ title, repo, date, url, status }) {
  return (
    <a href={url} className="block py-3 border-b last:border-0
          hover:bg-[--blue-10] transition-colors">
      <p className="text-sm font-medium text-[--fg]">{title}</p>
      <p className="text-xs font-mono mt-0.5"
         style={{ color: status === 'merged' ? 'var(--blue-50)' : 'var(--fg-muted)' }}>
        {repo} &mdash; {date}
      </p>
    </a>
  )
}`,
    usageCode: `import { PullRequestRow } from "@/components/ui/PullRequestRow"

<PullRequestRow
  title="feat: add semantic search"
  repo="withmemora/memora"
  date="Mar 2026"
  url="https://github.com/..."
  status="merged"
/>`,
    props: [
      { name: 'title', type: 'string', default: '—', description: 'PR title text' },
      { name: 'repo', type: 'string', default: '—', description: 'Repository name (owner/repo)' },
      { name: 'date', type: 'string', default: '—', description: 'Date string for display' },
      { name: 'url', type: 'string', default: '—', description: 'URL to the pull request' },
      { name: 'status', type: '"merged" | "open"', default: '—', description: 'PR merge state' },
    ],
  },
  {
    slug: 'stat-chip',
    name: 'Stat Chip',
    icon: Tag,
    description: 'Small pill badge for project statistics with blue tint styling.',
    isNew: false,
    sourceCode: `export function StatChip({ label, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="inline-flex text-[11px] font-mono px-2 py-0.5 rounded-md"
      style={{
        color: 'var(--blue-50)',
        border: '1px solid var(--blue-50)',
        background: 'var(--blue-10)',
      }}>
      {label}
    </motion.div>
  )
}`,
    usageCode: `import { StatChip } from "@/components/ui/StatChip"

<StatChip label="Rust" index={0} />
<StatChip label="Python" index={1} />
<StatChip label="TypeScript" index={2} />`,
    props: [
      { name: 'label', type: 'string', default: '—', description: 'Text displayed inside the chip' },
      { name: 'index', type: 'number', default: '0', description: 'Stagger delay index for entrance animation' },
    ],
  },
  {
    slug: 'nav-pill',
    name: 'Nav Pill',
    icon: Navigation,
    description: 'Active-route pill navigation with blue dot indicator.',
    isNew: false,
    sourceCode: `export function PagesSidebar() {
  const pathname = usePathname()
  const PAGES = [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Blog', href: '/blog' },
    { label: 'Components', href: '/components' },
  ]
  return (
    <aside className="hidden xl:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col gap-3 z-20">
      {PAGES.map(page => {
        const isActive = pathname === page.href
        return (
          <Link key={page.href} href={page.href}
            className={\`text-xs tracking-wide transition-colors relative \${
              isActive ? 'text-[--fg] font-medium' : 'text-[--fg-muted] hover:text-[--fg]'
            }\`}>
            {isActive && (
              <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-[2px] h-3 bg-[--blue] rounded-full" />
            )}
            {page.label}
          </Link>
        )
      })}
    </aside>
  )
}`,
    usageCode: `import { PagesSidebar } from "@/components/nav/PagesSidebar"

<PagesSidebar />`,
    props: [
      { name: '(none)', type: '—', default: '—', description: 'No props. Uses usePathname() internally.' },
    ],
  },
  {
    slug: 'theme-toggle',
    name: 'Theme Toggle',
    icon: Sun,
    description: 'Sun/moon icon swap using Motion AnimatePresence with mounted guard.',
    isNew: false,
    sourceCode: `export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="w-8 h-8" />
  const isDark = resolvedTheme === 'dark'
  return (
    <button onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="p-2 hover:bg-white/5 rounded-md transition-colors text-[--fg-muted] hover:text-[--fg]">
      <AnimatePresence mode="wait">
        <motion.div key={resolvedTheme}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.15 }}>
          {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </motion.div>
      </AnimatePresence>
    </button>
  )
}`,
    usageCode: `import { ThemeToggle } from "@/components/nav/ThemeToggle"

<ThemeToggle />`,
    props: [
      { name: '(none)', type: '—', default: '—', description: 'No props. Uses next-themes internally.' },
    ],
  },
  {
    slug: 'overview-card',
    name: 'Overview Card',
    icon: User,
    description: 'Structured key/value bio display. Icon + label + value rows.',
    isNew: false,
    sourceCode: `export function OverviewCard() {
  return (
    <div className="border border-[--border] rounded-xl p-4 inline-flex flex-col gap-2 bg-[--bg-card]">
      {FIELDS.map(f => {
        const Icon = f.icon
        return (
          <div className="flex items-center gap-2">
            <Icon className="w-4 h-4 shrink-0" style={{ color: 'var(--blue-50)' }} />
            <span className="text-xs text-[--fg-muted]">{f.label}</span>
            <span className="text-xs text-[--fg]">{f.value}</span>
          </div>
        )
      })}
    </div>
  )
}`,
    usageCode: `import { OverviewCard } from "@/components/hero/OverviewCard"

<OverviewCard />`,
    props: [
      { name: '(none)', type: '—', default: '—', description: 'No props. Renders hardcoded fields.' },
    ],
  },
  {
    slug: 'index-sidebar',
    name: 'Index Sidebar',
    icon: List,
    description: 'Scroll-spy section navigator with active translateX shift indicator.',
    isNew: true,
    sourceCode: `export function IndexSidebar() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) setActive(e.target.id)
      }
    }, { threshold: 0.4 })
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return (
    <aside className="hidden xl:flex flex-col z-20"
      style={{ position: 'fixed', left: 'calc(50% + 360px)', top: '50%', transform: 'translateY(-50%)' }}>
      <span className="text-[10px] uppercase tracking-[0.2em] text-[--fg-muted] pb-2 border-b border-dotted border-[--border] mb-3 block">
        INDEX
      </span>
      {SECTIONS.map(s => (
        <button key={s.id} onClick={() => scrollTo(s.id)}
          className={\`text-xs text-left transition-all duration-150 flex items-center gap-1.5 \${
            active === s.id
              ? 'text-[--fg] font-medium translate-x-1'
              : 'text-[--fg-muted] translate-x-0 hover:text-[--fg-secondary]'
          }\`}>
          {active === s.id && <span className="text-[--blue] text-[10px]">—</span>}
          {s.label}
        </button>
      ))}
    </aside>
  )
}`,
    usageCode: `import { IndexSidebar } from "@/components/nav/IndexSidebar"

<IndexSidebar />`,
    props: [
      { name: '(none)', type: '—', default: '—', description: 'No props. Uses IntersectionObserver internally.' },
    ],
  },
]
