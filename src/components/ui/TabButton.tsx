'use client'

export function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-xs border-b-2 transition-colors ${
        active ? 'border-[--blue] text-[--fg]' : 'border-transparent text-[--fg-muted] hover:text-[--fg]'
      }`}
    >
      {label}
    </button>
  )
}

export function TabPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`text-xs px-3 py-1.5 rounded-md border transition-all ${
        active
          ? 'border-[--blue]/40 bg-[--blue-10] text-[--blue]'
          : 'border-[--border] text-[--fg-muted] hover:border-[--border-strong]'
      }`}
    >
      {label}
    </button>
  )
}
