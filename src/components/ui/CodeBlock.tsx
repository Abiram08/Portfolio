'use client'

import { useState } from 'react'

export function CodeBlock({ language, code, copyable }: { language: string; code: string; copyable?: boolean }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!copyable) return
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="relative rounded-xl border border-[--border] bg-[--bg-card] p-4 font-mono text-xs overflow-x-auto">
      {copyable && (
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 text-[10px] text-[--fg-muted] hover:text-[--fg] transition-colors"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      )}
      <pre className="text-[--fg-secondary] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  )
}
