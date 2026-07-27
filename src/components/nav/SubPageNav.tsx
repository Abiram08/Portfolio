"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/nav/ThemeToggle";

interface Props {
  backLabel?: string;
  backHref?: string;
  title?: string;
}

export function SubPageNav({ backLabel = "Home", backHref = "/", title }: Props) {
  return (
    <nav className="sticky top-0 z-20 w-full bg-[--bg-card]">
      <div className="max-w-[680px] mx-auto px-6 h-11 flex items-center justify-between">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs text-[--fg-muted] hover:text-[--fg] transition-all duration-150"
        >
          <ArrowLeft size={13} />
          {backLabel}
        </Link>

        {title && (
          <span className="absolute left-1/2 -translate-x-1/2 text-xs text-[--fg-muted] uppercase tracking-[0.15em]">
            {title}
          </span>
        )}

        <ThemeToggle />
      </div>
    </nav>
  );
}
