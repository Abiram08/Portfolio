"use client";

import { motion } from "motion/react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ProjectsSection({ limit }: { limit?: number }) {
  const featured = PROJECTS.filter((p) => p.featured);
  const displayed = limit ? featured.slice(0, limit) : featured;

  return (
    <>
      <SectionLabel number="02">Projects</SectionLabel>
      <h2 className="font-display text-xl font-bold text-[--fg] md:text-2xl">
        Projects
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {displayed.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.35,
              delay: i * 0.05,
              ease: [0.25, 1, 0.5, 1],
            }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </>
  );
}
