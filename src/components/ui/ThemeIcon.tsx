"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

/** Simple Icons CDN — flips pure white icons in light mode so they stay visible. */
export function ThemeIcon({
  icon,
  color,
  name,
  size = 16,
  className = "",
  decorative = false,
}: {
  icon: string;
  color: string;
  name?: string;
  size?: number;
  className?: string;
  /** Parent already exposes the name, so skip the native tooltip. */
  decorative?: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  const [error, setError] = useState(false);

  useEffect(() => setMounted(true), []);

  const hex = color.replace("#", "").toLowerCase();
  const effective =
    mounted &&
    resolvedTheme === "light" &&
    (hex === "fff" || hex === "ffffff")
      ? "1a1a1a"
      : color.replace("#", "");

  if (error) {
    return (
      <span
        className={`inline-flex items-center justify-center text-[10px] text-(--fg-muted) ${className}`}
        style={{ width: size, height: size }}
      >
        ?
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://cdn.simpleicons.org/${icon}/${effective}`}
      alt={decorative ? "" : (name ?? "")}
      title={decorative ? undefined : name}
      width={size}
      height={size}
      className={className}
      loading="lazy"
      onError={() => setError(true)}
    />
  );
}
