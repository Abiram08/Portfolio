"use client";

import { motion } from "motion/react";

export function AnimatedSection({
  id,
  children,
  className = "",
  divided = true,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  /** White top border (Tailwind-style section line). Default true. */
  divided?: boolean;
}) {
  return (
    <motion.section
      id={id}
      className={`${divided ? "section-line" : ""} ${className}`.trim()}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
    >
      {children}
    </motion.section>
  );
}
