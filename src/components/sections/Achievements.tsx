"use client";

import { motion } from "motion/react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Trophy, Medal, Award, Star } from "lucide-react";

const ICONS = [Trophy, Medal, Award, Star];

export function AchievementsSection() {
  return (
    <section id="achievements" className="max-w-[680px] mx-auto px-6 pt-16 pb-4">
      <SectionLabel number="06">Achievements</SectionLabel>

      <h2 className="font-display text-2xl md:text-3xl font-bold text-[--fg] mb-2">
        Recognition
      </h2>
      <p className="text-sm text-[--fg-secondary] mb-8 max-w-[55ch]">
        Hackathon wins, open source selections, and milestones from the journey.
      </p>

      <div className="space-y-3">
        {ACHIEVEMENTS.map((item, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.35,
                delay: i * 0.08,
                ease: [0.25, 1, 0.5, 1],
              }}
              className="flex items-start gap-4 p-4 rounded-xl border border-[--border] bg-[--bg-card] hover:border-[--border-hover] transition-colors duration-150"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: "var(--orange-10)",
                  border: "1px solid var(--orange-25)",
                }}
              >
                <Icon size={18} style={{ color: "var(--orange)" }} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-sm font-semibold text-[--fg]">
                    {item.label}
                  </h3>
                  <span className="text-[11px] font-ascii text-[--fg-muted]">
                    {item.year}
                  </span>
                </div>
                <p className="text-xs text-[--fg-secondary] mt-1">
                  <span
                    className="font-medium text-[--fg]"
                    style={{ color: "var(--orange)" }}
                  >
                    {item.result}
                  </span>{" "}
                  · {item.project} · {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
