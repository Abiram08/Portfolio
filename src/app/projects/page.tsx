import type { Metadata } from "next";
import { ProjectsBrowser } from "@/components/sections/ProjectsBrowser";
import { Section } from "@/components/ui/Section";
import { Footer } from "@/footer/Footer";
import { PROJECTS } from "@/data/projects";
import { fetchGitHubMeta, starsFor } from "@/lib/github";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Tools I build to use every day, and smaller builds I make to understand how things work underneath.",
};

export default async function ProjectsPage() {
  const meta = await fetchGitHubMeta("Abiram08");
  const stars = Object.fromEntries(PROJECTS.map((p) => [p.slug, starsFor(meta, p.repo)]));

  return (
    <main id="main-content" className="content-rail">
      <div className="relative">
        <Section animate={false}>
          <h1 className="page-title">Projects</h1>
          <p className="page-lede">
            Tools I build to use every day, and smaller builds I make to
            understand how things work underneath.
          </p>
          <div className="mt-8">
            <ProjectsBrowser stars={stars} />
          </div>
        </Section>

        <Footer />
      </div>
    </main>
  );
}
