"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ThemeIcon } from "@/components/ui/ThemeIcon";

export default function ProjectCard({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const href = project.website || project.repo;
  const isLive = project.status === "live";
  const statusLabel =
    project.status === "building"
      ? "Building"
      : project.status === "live"
        ? "Live"
        : project.status === "shipped"
          ? "Shipped"
          : "WIP";

  return (
    <motion.article
      whileHover={
        reduced
          ? undefined
          : {
              y: -4,
              transition: { duration: 0.25, ease: [0.25, 1, 0.5, 1] },
            }
      }
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[--bg-card] transition-[box-shadow] duration-300"
      style={{
        /* thinnest, grayest edge — present, not loud */
        border: "1px solid color-mix(in srgb, var(--fg) 8%, transparent)",
        boxShadow: "0 0 0 0 transparent",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 16px 40px -20px color-mix(in srgb, var(--fg) 18%, transparent)";
        e.currentTarget.style.borderColor =
          "color-mix(in srgb, var(--fg) 14%, transparent)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 0 0 0 transparent";
        e.currentTarget.style.borderColor =
          "color-mix(in srgb, var(--fg) 8%, transparent)";
      }}
    >
      {/* Preview */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block p-3 pb-0 outline-none focus-visible:ring-2 focus-visible:ring-[--orange] focus-visible:ring-inset sm:p-3.5 sm:pb-0"
        aria-label={`View ${project.name}`}
      >
        <div
          className="relative aspect-[16/11] w-full overflow-hidden rounded-xl"
          style={{ background: project.stage }}
        >
          <div
            className="absolute inset-[10%] overflow-hidden rounded-lg transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            style={{
              boxShadow:
                "0 18px 36px -14px color-mix(in srgb, var(--bg) 70%, transparent)",
            }}
          >
            {!imgError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.screenshot}
                alt={`${project.name} preview`}
                className="h-full w-full object-contain"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[--bg]">
                <span className="font-mono text-xs text-[--fg-muted]">
                  {project.name}
                </span>
              </div>
            )}
          </div>

          {/* hover veil + CTA hook */}
          <div
            className="pointer-events-none absolute inset-0 flex items-end justify-end p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "linear-gradient(to top, color-mix(in srgb, var(--bg) 45%, transparent), transparent 50%)",
            }}
            aria-hidden
          >
            <span className="flex h-8 w-8 translate-y-1 items-center justify-center rounded-md bg-[--bg-card] text-[--fg] opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight size={15} strokeWidth={2} />
            </span>
          </div>
        </div>
      </a>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[1.125rem] font-semibold tracking-tight text-[--fg] transition-colors duration-200 group-hover:text-[--fg]">
            {project.name}
          </h3>
          <span
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium text-[--fg-secondary]"
            style={{
              background: "color-mix(in srgb, var(--fg) 4%, transparent)",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background: isLive ? "var(--blue)" : "var(--orange)",
              }}
              aria-hidden
            />
            {statusLabel}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[--fg-secondary]">
          {project.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <ul
            className="flex flex-wrap items-center gap-2.5"
            aria-label="Tech stack"
          >
            {project.stack.slice(0, 5).map((s) => (
              <li
                key={s.name}
                className="opacity-80 transition-opacity duration-200 group-hover:opacity-100"
              >
                <ThemeIcon
                  icon={s.icon}
                  color={s.color}
                  name={s.name}
                  size={17}
                />
              </li>
            ))}
          </ul>

          {project.status !== "building" && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-[--fg-muted] transition-colors duration-200 hover:text-[--fg] group-hover:text-[--fg-secondary]"
            >
              View Project
              <ArrowUpRight
                size={14}
                strokeWidth={2}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
