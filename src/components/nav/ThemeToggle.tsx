"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/**
 * Both icons are always rendered; CSS crossfades them (scale + blur bridges
 * the swap). No animation library needed for a 150ms icon change.
 */
export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-9 w-9" aria-hidden />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="theme-toggle"
      data-dark={isDark ? "" : undefined}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <Moon className="theme-icon theme-icon-moon" size={16} strokeWidth={1.75} aria-hidden />
      <Sun className="theme-icon theme-icon-sun" size={16} strokeWidth={1.75} aria-hidden />
    </button>
  );
}
