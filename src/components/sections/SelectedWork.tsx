import Link from 'next/link';
import { featuredProjects, projectsConfig } from '@/config/projects';
import ProjectCard from './ProjectCard';

export default function SelectedWork() {
  const secondaryProjects = projectsConfig.filter((p) => !p.featured);

  return (
    <section id="work" className="border-b border-border py-16 md:py-24">
      <div className="section-container">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-text">
              01 // Selected Work
            </p>
            <h2 className="text-[var(--text-h2)] font-bold tracking-[-0.025em] text-foreground">
              Production &amp; Systems Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Three primary builds spanning full-stack web products, TF-IDF retrieval, and C systems tooling—each with explicit verification boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {secondaryProjects.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6 text-sm text-muted">
            <span className="font-mono text-xs uppercase tracking-wider">Additional case studies:</span>
            {secondaryProjects.map((proj) => (
              <Link
                key={proj.id}
                href={`/projects/${proj.slug}`}
                className="rounded-md border border-border bg-surface px-3 py-1 font-mono text-xs text-foreground motion-transition hover:border-border-strong hover:text-accent-text"
              >
                {proj.title} →
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
