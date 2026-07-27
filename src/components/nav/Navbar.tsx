"use client";

import { useEffect, useState } from "react";
import { Github } from "lucide-react";
import { ThemeToggle } from "@/components/nav/ThemeToggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 w-full transition-all duration-200"
      style={{
        backgroundColor: scrolled
          ? "color-mix(in srgb, var(--bg) 85%, transparent)"
          : "var(--bg)",
        borderBottom: `1px solid ${scrolled ? "var(--line)" : "transparent"}`,
        backdropFilter: scrolled ? "blur(14px)" : "none",
      }}
    >
      <nav
        className="mx-auto flex h-12 w-full max-w-[var(--content-max)] items-center justify-between px-4 sm:px-6"
        aria-label="Primary"
      >
        <a
          href="https://github.com/Abiram08"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-mono text-[--fg-muted] transition-colors hover:text-[--fg]"
        >
          @abiram08
        </a>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/Abiram08/Portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[--fg-muted] transition-colors hover:bg-[--bg-card-hover] hover:text-[--fg]"
            aria-label="Portfolio source"
          >
            <Github size={16} strokeWidth={1.75} />
          </a>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
