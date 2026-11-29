"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useHotkeys } from "react-hotkeys-hook";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, CornerDownLeft, Search } from "lucide-react";
import { PROJECTS } from "@/data/projects";

type Command = {
  id: string;
  label: string;
  group: "Pages" | "Projects" | "Links";
  href?: string;
  scroll?: string;
  hint?: string;
};

const COMMANDS: Command[] = [
  { id: "home", label: "Home", group: "Pages", href: "/" },
  { id: "projects", label: "Projects", group: "Pages", href: "/projects" },
  { id: "experience", label: "Experience", group: "Pages", scroll: "experience", hint: "section" },
  { id: "stack", label: "Tech stack", group: "Pages", scroll: "skills", hint: "section" },
  ...PROJECTS.map((p) => ({
    id: `p-${p.slug}`,
    label: p.name,
    group: "Projects" as const,
    href: `/projects/${p.slug}`,
    hint: p.category,
  })),
  { id: "github", label: "GitHub", group: "Links", href: "https://github.com/Abiram08" },
  { id: "x", label: "X / Twitter", group: "Links", href: "https://x.com/abiram028" },
  { id: "email", label: "Email", group: "Links", href: "mailto:nellaiabiram08@gmail.com" },
  { id: "resume", label: "Résumé", group: "Links", href: "/images/Abiram.pdf" },
];

/** Opened with ⌘K / Ctrl K or the navbar search button. Deliberately no
 *  open/close animation: keyboard-triggered and used often. */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const listRef = useRef<HTMLDivElement>(null);

  useHotkeys(
    "meta+k,ctrl+k",
    (e) => {
      e.preventDefault();
      setOpen((v) => !v);
    },
    { enableOnFormTags: true },
  );

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-command-palette", onOpen);
    return () => window.removeEventListener("open-command-palette", onOpen);
  }, []);

  useEffect(() => {
    if (!open) setQuery("");
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint?.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => setSelected(0), [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${selected}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  const execute = useCallback(
    (cmd: Command) => {
      setOpen(false);
      if (cmd.scroll) {
        if (pathname !== "/") router.push(`/#${cmd.scroll}`);
        else document.getElementById(cmd.scroll)?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (!cmd.href) return;
      if (/^(https?:|mailto:)/.test(cmd.href) || cmd.href.endsWith(".pdf")) {
        window.open(cmd.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(cmd.href);
      }
    },
    [pathname, router],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = Math.max(filtered.length, 1);
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((i) => (i + 1) % n);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((i) => (i - 1 + n) % n);
    } else if (e.key === "Enter" && filtered[selected]) {
      e.preventDefault();
      execute(filtered[selected]);
    }
  };

  if (!open) return null;

  let index = -1;
  const groups = (["Pages", "Projects", "Links"] as const)
    .map((g) => ({ g, items: filtered.filter((c) => c.group === g) }))
    .filter((x) => x.items.length);

  return (
    <div className="cmdk-root" role="dialog" aria-modal="true" aria-label="Command menu">
      <div className="cmdk-backdrop" onClick={() => setOpen(false)} />
      <div className="cmdk" onKeyDown={onKeyDown}>
        <div className="cmdk-input">
          <Search size={15} strokeWidth={1.75} aria-hidden />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, projects, links…"
            aria-label="Search"
            aria-controls="cmdk-list"
            aria-activedescendant={filtered[selected] ? `cmd-${filtered[selected].id}` : undefined}
          />
          <kbd>esc</kbd>
        </div>

        <div ref={listRef} id="cmdk-list" className="cmdk-list" role="listbox">
          {groups.length === 0 && <p className="cmdk-empty">No results for “{query}”</p>}
          {groups.map(({ g, items }) => (
            <div key={g} role="group" aria-label={g}>
              <p className="cmdk-group">{g}</p>
              {items.map((item) => {
                index++;
                const i = index;
                const external = /^(https?:|mailto:)/.test(item.href ?? "") || item.href?.endsWith(".pdf");
                return (
                  <button
                    key={item.id}
                    id={`cmd-${item.id}`}
                    type="button"
                    role="option"
                    data-index={i}
                    aria-selected={i === selected}
                    className="cmdk-item"
                    onClick={() => execute(item)}
                    onMouseMove={() => setSelected(i)}
                  >
                    <span>{item.label}</span>
                    <span className="cmdk-hint">
                      {item.hint}
                      {external && <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden />}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="cmdk-foot">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>
              <CornerDownLeft size={10} strokeWidth={2} aria-hidden />
            </kbd>{" "}
            open
          </span>
        </div>
      </div>
    </div>
  );
}
