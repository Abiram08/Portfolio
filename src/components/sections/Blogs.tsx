"use client";

import { motion } from "motion/react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ViewAllButton } from "@/components/ui/ViewAllButton";

export function BlogsSection() {
  return (
    <>
      <SectionLabel number="05">Thoughts</SectionLabel>
      <h2 className="font-display text-xl font-bold text-[--fg] md:text-2xl">
        Thoughts
      </h2>

      <motion.div
        className="mt-10 flex flex-col items-center py-12 text-center"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
      >
        <p className="font-display text-lg text-[--fg-muted] md:text-xl">
          Still thinking...
        </p>
      </motion.div>

      <ViewAllButton href="/blog">View all thoughts</ViewAllButton>
    </>
  );
}
