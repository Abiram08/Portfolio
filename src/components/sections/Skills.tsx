"use client";

import { motion } from "motion/react";
import { SKILLS_ICONS } from "@/data/stack";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ThemeIcon } from "@/components/ui/ThemeIcon";

export function SkillsSection() {
  return (
    <>
      <SectionLabel number="04">Skills</SectionLabel>
      <h2 className="font-display text-xl font-bold text-[--fg] md:text-2xl">
        Tools I use
      </h2>
      <p className="mt-2 max-w-[44ch] text-sm text-[--fg-secondary]">
        Languages, frameworks, and tools I reach for most.
      </p>

      <div className="mt-7 flex flex-wrap gap-2">
        {SKILLS_ICONS.map((skill, idx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.25,
              delay: Math.min(idx * 0.01, 0.25),
            }}
            className="tech-chip !gap-2 !px-3 !py-2"
            title={skill.name}
          >
            <ThemeIcon
              icon={skill.icon}
              color={skill.color}
              name={skill.name}
              size={14}
            />
            <span className="text-xs text-[--fg-secondary]">{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </>
  );
}
