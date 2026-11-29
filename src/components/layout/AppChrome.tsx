"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/nav/Navbar";
import { CommandPalette } from "@/components/nav/CommandPalette";

export function AppChrome({
  children,
  repoStars,
}: {
  children: React.ReactNode;
  repoStars: number | null;
}) {
  const pathname = usePathname();
  const isTextOnly = pathname === "/signal";

  if (isTextOnly) return <>{children}</>;

  return (
    <>
      <CommandPalette />
      {/* Page shell: top bar, content, status-style footer. Borderless; blends with the page. */}
      <div className="window">
        <Navbar repoStars={repoStars} />
        {children}
      </div>
    </>
  );
}
