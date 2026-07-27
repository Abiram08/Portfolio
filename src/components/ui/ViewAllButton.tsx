"use client";

import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function ViewAllButton({
  href,
  children = "View all",
  external = false,
}: {
  href: string;
  children?: React.ReactNode;
  external?: boolean;
}) {
  const Icon = external ? ArrowUpRight : ArrowRight;

  return (
    <div className="mt-8 flex justify-center">
      <motion.a
        href={href}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className="btn-ghost"
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
        <Icon size={12} strokeWidth={1.75} aria-hidden />
      </motion.a>
    </div>
  );
}
