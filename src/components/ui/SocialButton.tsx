"use client";

import type { LucideIcon } from "lucide-react";

export default function SocialButton({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
}) {
  const external = !href.startsWith("mailto:") && !href.startsWith("/");
  const isPdf = href.endsWith(".pdf");

  return (
    <a
      href={href}
      target={external || isPdf ? "_blank" : undefined}
      rel={external || isPdf ? "noopener noreferrer" : undefined}
      aria-label={label}
      title={label}
      className="group relative inline-flex h-9 w-9 items-center justify-center rounded-md text-[--fg-muted] transition-colors duration-150 hover:bg-[--bg-card] hover:text-[--fg]"
    >
      <Icon size={16} strokeWidth={1.75} aria-hidden />
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-[--fg] px-2 py-1 text-[11px] font-medium text-[--bg] opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"

      >
        {label}
      </span>
    </a>
  );
}
