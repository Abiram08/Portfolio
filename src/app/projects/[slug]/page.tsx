import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Globe } from "lucide-react";
import { PROJECTS, STACK_ICONS, STATUS_LABEL, getProject } from "@/data/projects";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { ThemeIcon } from "@/components/ui/ThemeIcon";
import { Section } from "@/components/ui/Section";
import { Footer } from "@/footer/Footer";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: project.tagline };
}

/** Renders `inline code` spans in data strings. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("`") && part.endsWith("`") ? (
          <code key={i}>{part.slice(1, -1)}</code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main id="main-content" className="content-rail">
      <div className="relative">
        <Section animate={false}>
          <Link href="/projects" className="back-link">
            <ArrowLeft size={12} strokeWidth={1.75} aria-hidden />
            All projects
          </Link>

          <div className="pd-head">
            <h1 className="page-title">{project.name}</h1>
            <span className="pcard-pill" data-status={project.status}>
              {STATUS_LABEL[project.status]}
            </span>
          </div>
          <p className="page-lede">{project.tagline}</p>
          <p className="pd-meta">
            {project.kind === "learning" ? "Learning build" : project.category} · {project.year}
          </p>

          <div className="pd-actions">
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="pd-btn" data-primary="">
              <Github size={15} strokeWidth={1.75} aria-hidden />
              View on GitHub
            </a>
            {project.website && (
              <a href={project.website} target="_blank" rel="noopener noreferrer" className="pd-btn">
                <Globe size={15} strokeWidth={1.75} aria-hidden />
                Live site
                <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden />
              </a>
            )}
          </div>

          {project.screenshot ? (
            <div className="pd-shot">
              <span className="pcard-burst" data-burst={(index % 2) + 1} aria-hidden />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.screenshot} alt={`${project.name} screenshot`} />
            </div>
          ) : (
            <div className="detail-stage overflow-hidden">
              <ProjectPreview project={project} />
            </div>
          )}
        </Section>

        <Section>
          <div className="prose-block">
            <h2 className="section-label" data-tone="red">Overview</h2>
            {project.overview.map((p) => (
              <p key={p}>
                <Inline text={p} />
              </p>
            ))}
          </div>

          {project.stack.length > 0 && (
            <div className="prose-block mt-10">
              <h2 className="section-label" data-tone="violet">Stack</h2>
              <ul className="pd-stack">
                {project.stack.map((name) => {
                  const icon = STACK_ICONS[name];
                  return (
                    <li key={name}>
                      {icon && <ThemeIcon icon={icon.icon} color={icon.color} size={16} decorative />}
                      {name}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </Section>

        {project.steps && (
          <Section>
            <div className="prose-block">
              <h2 className="section-label" data-tone="blue">How it works</h2>
            </div>
            <ol className="steps">
              {project.steps.map((step, i) => (
                <li key={step.title} className="step">
                  <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {(project.highlights || project.learned) && (
          <Section>
            {project.highlights && (
              <div className="prose-block">
                <h2 className="section-label" data-tone="navy">Details</h2>
                <ul className="bullet-list">
                  {project.highlights.map((h) => (
                    <li key={h}>
                      <Inline text={h} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.learned && (
              <div className={`prose-block ${project.highlights ? "mt-10" : ""}`}>
                <h2 className="section-label" data-tone="red">What it taught me</h2>
                <ul className="bullet-list">
                  {project.learned.map((h) => (
                    <li key={h}>
                      <Inline text={h} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Section>
        )}

        <Section>
          <Link href={`/projects/${next.slug}`} className="pd-next">
            <span className="pd-next-text">
              <span className="pd-next-label">Next project</span>
              <span className="pd-next-name">{next.name}</span>
              <span className="pd-next-tag">{next.tagline}</span>
              <span className="pd-next-go">
                Open <ArrowRight size={13} strokeWidth={1.75} className="pcard-arrow" aria-hidden />
              </span>
            </span>
            {next.screenshot && (
              <span className="pd-next-thumb" aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={next.screenshot} alt="" loading="lazy" />
              </span>
            )}
          </Link>
        </Section>

        <Footer />
      </div>
    </main>
  );
}
