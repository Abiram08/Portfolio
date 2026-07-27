"use client";

import { motion } from "motion/react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import { Footer } from "@/footer/Footer";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default function ProjectsPage() {
  return (
    <>
      <main className="content-rail">
        <div className="px-4 pt-12 pb-8 sm:px-6">
          <SectionLabel>Work</SectionLabel>
          <h1 className="font-display text-xl md:text-2xl font-bold text-[--fg] mb-3">
            All Projects
          </h1>
          <p className="text-sm text-[--fg-secondary] leading-relaxed mb-8 max-w-[55ch]">
            Every project I&apos;ve built — featured work, hackathon winners, and
            open source tools.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.06,
                  ease: [0.25, 1, 0.5, 1],
                }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="section-line">
          <Footer />
        </div>
      </main>
    </>
  );
}
