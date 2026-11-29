"use client";

import { useState } from "react";
import { PROJECTS, type ProjectKind } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import { SegmentedControl } from "@/components/ui/SegmentedControl";

type Filter = "all" | ProjectKind;

const BLURB: Record<Filter, string> = {
  all: "Everything, newest first.",
  tool: "Tools I build to use every day.",
  learning: "Built to learn one thing properly, from the database up.",
};

export function ProjectsBrowser({ stars }: { stars: Record<string, number | undefined> }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.kind === filter);
  const count = (k: ProjectKind) => PROJECTS.filter((p) => p.kind === k).length;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl<Filter>
          label="Filter projects"
          controls="project-grid"
          value={filter}
          onChange={setFilter}
          items={[
            { id: "all", label: "All", count: PROJECTS.length },
            { id: "tool", label: "Tools", count: count("tool") },
            { id: "learning", label: "Learning", count: count("learning") },
          ]}
        />
        <p className="text-xs text-(--fg-muted)">{BLURB[filter]}</p>
      </div>

      <div id="project-grid" role="tabpanel" className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} stars={stars[project.slug]} />
        ))}
      </div>
    </>
  );
}
