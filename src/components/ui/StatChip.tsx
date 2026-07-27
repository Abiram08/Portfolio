"use client";

import { motion } from "motion/react";

/** Theme-safe chip — same look in light and dark via tokens. */
export function StatChip({
  label,
  index = 0,
}: {
  label: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
      className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] text-[--fg-secondary]"
      style={{
        border: "1px solid var(--line)",
        background: "var(--bg-card)",
      }}
    >
      {label}
    </motion.div>
  );
}
