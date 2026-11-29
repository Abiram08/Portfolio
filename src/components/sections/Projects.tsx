import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { fetchGitHubMeta, starsFor } from "@/lib/github";

/** Home: featured tools only (Lorex + Quota). */
export async function ProjectsSection() {
  const featured = PROJECTS.filter((p) => p.featured);
  const meta = await fetchGitHubMeta("Abiram08");

  return (
    <>
      <div className="section-head">
        <SectionLabel tone="violet" as="h2">Featured work</SectionLabel>
        <Link href="/projects" className="text-link">
          All projects
          <ArrowRight size={12} strokeWidth={1.75} aria-hidden />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} stars={starsFor(meta, project.repo)} />
        ))}
      </div>
    </>
  );
}
