"use client";

import { motion } from "motion/react";
import { EXPERIENCE } from "@/data/experience";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ThemeIcon } from "@/components/ui/ThemeIcon";

export function ExperienceSection() {
  return (
    <>
      <SectionLabel number="01">Experience</SectionLabel>

      <div className="mt-6">
        {EXPERIENCE.map((entry, idx) => {
          const isLast = idx === EXPERIENCE.length - 1;

          return (
            <motion.article
              key={`${entry.role}-${entry.org}`}
              className="relative flex gap-4"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05,
                ease: [0.25, 1, 0.5, 1],
              }}
            >
              {/* Timeline rail */}
              <div className="relative flex w-3 shrink-0 flex-col items-center">
                <span
                  className="relative z-[1] mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    background: entry.current
                      ? "var(--fg)"
                      : "var(--bg)",
                    border: entry.current
                      ? "2px solid var(--fg)"
                      : "2px solid var(--fg-muted)",
                    boxShadow: entry.current
                      ? "0 0 0 3px var(--accent-10)"
                      : undefined,
                  }}
                  aria-hidden
                />
                {!isLast && (
                  <span
                    className="absolute top-4 bottom-0 w-px"
                    style={{ background: "var(--line)" }}
                    aria-hidden
                  />
                )}
              </div>

              {/* Content */}
              <div className={`min-w-0 flex-1 ${isLast ? "pb-0" : "pb-10"}`}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-semibold leading-snug text-[--fg]">
                      {entry.role}
                      <span className="font-normal text-[--fg-muted]">
                        {" "}
                        ·{" "}
                        {entry.href ? (
                          <a
                            href={entry.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[--fg-secondary] transition-colors"
                          >
                            {entry.org}
                          </a>
                        ) : (
                          entry.org
                        )}
                      </span>
                    </h3>
                    <p className="mt-0.5 text-xs text-[--fg-muted]">
                      {entry.location}
                      {entry.employment ? `, ${entry.employment}` : ""}
                    </p>
                  </div>
                  <time className="shrink-0 text-xs tabular-nums text-[--fg-muted] sm:pt-0.5">
                    {entry.period}
                  </time>
                </div>

                <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[--fg-secondary]">
                  {entry.description}
                </p>

                {entry.bullets.length > 0 && (
                  <ul className="mt-3 max-w-[54ch] space-y-1.5">
                    {entry.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex gap-2 text-sm leading-relaxed text-[--fg-secondary]"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[--fg-muted]"
                          aria-hidden
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}

                {entry.stack.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {entry.stack.map((s) => (
                      <ThemeIcon
                        key={s.icon}
                        icon={s.icon}
                        color={s.color}
                        name={s.name}
                        size={18}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </>
  );
}
