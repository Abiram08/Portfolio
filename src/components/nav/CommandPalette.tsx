"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useHotkeys } from "react-hotkeys-hook";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";

const COMMANDS = [
  { label: "Home", id: "home", href: "/", section: "Page" },
  { label: "Projects", id: "projects", href: "/projects", section: "Page" },
  { label: "Blog", id: "blog", href: "/blog", section: "Page" },
  { label: "Experience", id: "experience", scroll: "experience", section: "Section" },
  { label: "Projects", id: "projects-section", scroll: "projects", section: "Section" },
  { label: "Open Source", id: "open-source", scroll: "open-source", section: "Section" },
  { label: "Skills", id: "skills", scroll: "skills", section: "Section" },
  { label: "Blogs", id: "blogs", scroll: "blogs", section: "Section" },
  { label: "GitHub", id: "github", href: "https://github.com/Abiram08", section: "External" },
  { label: "Email", id: "email", href: "mailto:nellaiabiram08@gmail.com", section: "External" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const router = useRouter();

  useHotkeys("meta+k,ctrl+k", (e) => {
    e.preventDefault();
    setOpen((prev) => !prev);
  });

  useEffect(() => {
    const openHandler = () => setOpen(true);
    window.addEventListener("open-command-palette", openHandler);
    return () => window.removeEventListener("open-command-palette", openHandler);
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return COMMANDS.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.section.toLowerCase().includes(q),
    );
  }, [query]);

  const execute = useCallback((cmd: (typeof COMMANDS)[number]) => {
    setOpen(false);
    setQuery("");
    if (cmd.href) {
      if (cmd.href.startsWith("http") || cmd.href.startsWith("mailto")) {
        window.open(cmd.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(cmd.href);
      }
    } else if (cmd.scroll) {
      const el = document.getElementById(cmd.scroll);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [router]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((i) => (i + 1) % Math.max(filtered.length, 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((i) => (i - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      }
      if (e.key === "Enter" && filtered[selected]) {
        execute(filtered[selected]);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, selected, filtered, execute]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div
            className="fixed inset-0 bg-[--bg]/90"
            onClick={() => setOpen(false)}
          />
          <motion.div
            className="relative bg-[--bg-card] rounded-lg shadow-2xl w-full max-w-[440px] overflow-hidden border border-[--line]"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className="px-4 py-3 flex items-center gap-3">
              <span className="text-xs text-[--fg-muted]">⌘</span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or section..."
                className="flex-1 bg-transparent text-sm text-[--fg] placeholder:text-[--fg-muted] outline-none"
                autoFocus
              />
            </div>

            <div
              className="p-2 max-h-[320px] overflow-y-auto"
              role="listbox"
              aria-label="Command results"
              aria-activedescendant={filtered[selected] ? `cmd-${filtered[selected].id}` : undefined}
            >
              {filtered.length === 0 ? (
                <p className="px-3 py-4 text-xs text-[--fg-muted] text-center">
                  No commands found.
                </p>
              ) : (
                filtered.map((item, i) => (
                  <button
                    key={item.id}
                    id={`cmd-${item.id}`}
                    type="button"
                    role="option"
                    aria-selected={i === selected}
                    onClick={() => execute(item)}
                    onMouseEnter={() => setSelected(i)}
                    className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors duration-150 flex items-center justify-between ${
                      i === selected
                        ? "bg-[--accent-10] text-[--fg]"
                        : "text-[--fg-secondary] hover:bg-[--bg-card-hover]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-[--fg-muted]">
                      {item.section}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="px-4 py-2 flex items-center justify-between text-[10px] text-[--fg-muted] border-t border-[--line]">
              <span>↑↓ to navigate</span>
              <span>↵ to select</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
