import { SectionLabel } from '@/components/ui/SectionLabel'
import { fetchAnalytics } from '@/lib/analytics'

export async function ViewsSection() {
  const analytics = await fetchAnalytics()

  if (!analytics) return null

  return (
    <>
      <SectionLabel>Views</SectionLabel>

      <div className="rounded-xl p-4" style={{ border: '1px solid var(--line)' }}>
        <div className="flex justify-center gap-8">
          <div className="text-center">
            <p className="text-2xl font-semibold text-[--fg]">
              {analytics.visitors.toLocaleString()}
            </p>
            <p className="text-[10px] uppercase tracking-widest text-[--fg-muted] mt-1">
              Unique Visitors
            </p>
          </div>
          <div className="w-px" style={{ background: 'var(--line)' }} />
          <div className="text-center">
            <p className="text-2xl font-semibold text-[--fg]">
              {analytics.sessions.toLocaleString()}
            </p>
            <p className="text-[10px] uppercase tracking-widest text-[--fg-muted] mt-1">
              Sessions
            </p>
          </div>
          <div className="w-px" style={{ background: 'var(--line)' }} />
          <div className="text-center">
            <p className="text-2xl font-semibold text-[--fg]">
              {analytics.views.toLocaleString()}
            </p>
            <p className="text-[10px] uppercase tracking-widest text-[--fg-muted] mt-1">
              Views
            </p>
          </div>
        </div>
        <p className="text-[11px] text-[--fg-muted] text-center mt-4">
          Analytics via OpenPanel &middot; All time
        </p>
      </div>
    </>
  )
}
