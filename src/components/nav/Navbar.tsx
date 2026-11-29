"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Github, Search } from "lucide-react";
import { ThemeToggle } from "@/components/nav/ThemeToggle";

const TABS = [
  { href: "/", name: "Home" },
  { href: "/projects", name: "Projects" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

const REPO = "https://github.com/Abiram08/Portfolio";

/** Top bar: plain text page links, actions. Sticky, borderless. */
export function Navbar({ repoStars }: { repoStars: number | null }) {
  const pathname = usePathname();
  const [mod, setMod] = useState("Ctrl");

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setMod("⌘");
  }, []);

  return (
    <header className="titlebar">
      <nav className="tb-tabs" aria-label="Primary">
        {TABS.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className="tb-tab"
            aria-current={isActive(pathname, tab.href) ? "page" : undefined}
          >
            {tab.name}
          </Link>
        ))}
      </nav>

      <div className="tb-actions">
        <button
          type="button"
          className="nav-search"
          onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
          aria-label={`Search (${mod} K)`}
        >
          <Search size={14} strokeWidth={1.75} aria-hidden />
          <span className="nav-kbds" aria-hidden>
            <kbd>{mod}</kbd>
            <kbd>K</kbd>
          </span>
        </button>

        <a
          href={REPO}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-gh"
          aria-label={
            repoStars !== null
              ? `Portfolio source on GitHub, ${repoStars} ${repoStars === 1 ? "star" : "stars"}`
              : "Portfolio source on GitHub"
          }
          title={repoStars !== null ? `Star this portfolio on GitHub (${repoStars})` : "Source on GitHub"}
        >
          <Github size={15} strokeWidth={1.75} aria-hidden />
          {repoStars !== null && <span>{repoStars}</span>}
        </a>

        <span className="nav-sep" aria-hidden />

        <ThemeToggle />
      </div>
    </header>
  );
}
