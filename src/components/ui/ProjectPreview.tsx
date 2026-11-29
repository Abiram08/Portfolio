"use client";

import { useState } from "react";
import { PROJECTS, type Project } from "@/data/projects";

/**
 * Stage for a project card: the project's screenshot (a sunburst backdrop
 * fades in behind it on hover), or its name in a bordered tile if there is
 * none (or it fails to load).
 * Purely decorative → aria-hidden.
 */
export function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className="pcard-stage" aria-hidden>
      <StageContent project={project} />
    </div>
  );
}

function StageContent({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);

  if (project.screenshot && !imgError) {
    // alternate the two hover backdrops down the list
    const burst = (PROJECTS.findIndex((p) => p.slug === project.slug) % 2) + 1;
    return (
      <>
        <span className="pcard-burst" data-burst={burst} />
          <div className="pcard-shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.screenshot} alt="" loading="lazy" onError={() => setImgError(true)} />
        </div>
      </>
    );
  }

  return (
    <div className="pcard-emblem">
      <span>{project.name}</span>
    </div>
  );
}
