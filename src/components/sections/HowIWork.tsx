import Link from 'next/link';
import { skillCategories } from '@/data/skills';
import { getProjectBySlug } from '@/config/projects';
import ArchitectureExplorer from './ArchitectureExplorer';

export default function HowIWork() {
  return (
    <section id="architecture" className="border-b border-border py-16 md:py-24">
      <div className="section-container space-y-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-text">
              02 // How I Work
            </p>
            <h2 className="text-[var(--text-h2)] font-bold tracking-[-0.025em] text-foreground">
              Real Architectures &amp; Verified Stack
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            System patterns taken directly from my codebases—with explicit fallbacks, test boundaries, and zero speculative claims.
          </p>
        </div>

        <ArchitectureExplorer />

        {/* Compact Stack Strip where every chip links to a proving project */}
        <div className="card-surface rounded-xl p-5 sm:p-6">
          <div className="mb-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
            <h3 className="font-mono text-xs uppercase tracking-wider text-foreground">
              Stack (Each tag links to a proving project)
            </h3>
            <span className="font-mono text-xs text-muted">
              Only project-backed skills shown
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillCategories.map((category) => (
              <div key={category.name}>
                <div className="mb-2.5 font-mono text-xs text-muted">
                  {category.name}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => {
                    const primarySlug = skill.projects[0];
                    const provingProject = primarySlug ? getProjectBySlug(primarySlug) : undefined;
                    if (!provingProject) return null;
                    return (
                      <Link
                        key={skill.name}
                        href={`/projects/${provingProject.slug}`}
                        title={`Proven in ${skill.projects.map((s) => getProjectBySlug(s)?.title ?? s).join(', ')}`}
                        className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground motion-transition hover:border-accent hover:text-accent-text"
                      >
                        {skill.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
