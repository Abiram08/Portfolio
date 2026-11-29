"use client";

import Link from "next/link";
import { Github, Globe } from "lucide-react";
import { STACK_ICONS, STATUS_LABEL, type Project } from "@/data/projects";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { ThemeIcon } from "@/components/ui/ThemeIcon";
import { TipRow } from "@/components/ui/TipRow";

export default function ProjectCard({ project, stars }: { project: Project; stars?: number }) {
  return (
    <article className="pcard">
      <span className="pcard-corner pcard-corner-tl" aria-hidden />
      <span className="pcard-corner pcard-corner-tr" aria-hidden />
      <span className="pcard-corner pcard-corner-bl" aria-hidden />
      <span className="pcard-corner pcard-corner-br" aria-hidden />
      <div className="pcard-media">
        <ProjectPreview project={project} />
      </div>

      <div className="pcard-body">
        <div className="pcard-title">
          <h3>
            <Link href={`/projects/${project.slug}`} className="pcard-link">
              {project.name}
            </Link>
          </h3>
          <div className="pcard-actions">
            <span className="pcard-pill" data-status={project.status}>
              {STATUS_LABEL[project.status]}
            </span>
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label={`${project.name} website`}
                title="Website"
              >
                <Globe size={15} strokeWidth={1.75} aria-hidden />
              </a>
            )}
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn pcard-gh"
              aria-label={
                stars !== undefined
                  ? `${project.name} on GitHub, ${stars} ${stars === 1 ? "star" : "stars"}`
                  : `${project.name} on GitHub`
              }
              title={stars !== undefined ? `${stars} ${stars === 1 ? "star" : "stars"} on GitHub` : "GitHub"}
            >
              <Github size={15} strokeWidth={1.75} aria-hidden />
              {stars !== undefined && stars > 0 && <span>{stars}</span>}
            </a>
          </div>
        </div>

        <p className="pcard-desc">{project.tagline}</p>

        <TipRow className="pcard-icons-wrap">
          <ul className="pcard-icons" aria-label="Built with">
            {project.stack.map((name) => {
              const icon = STACK_ICONS[name];
              return (
                <li key={name} className="tech-icon tech-icon-sm" tabIndex={0} aria-label={name}>
                  {icon ? (
                    <ThemeIcon icon={icon.icon} color={icon.color} name={name} size={18} decorative />
                  ) : (
                    <span className="pcard-icon-text">{name}</span>
                  )}
                  <span className="tech-tooltip" role="tooltip">
                    {name}
                  </span>
                </li>
              );
            })}
          </ul>
        </TipRow>
      </div>
    </article>
  );
}
