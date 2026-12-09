import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';
import { Project } from '@/config/projects';
import { isValidExternalUrl } from '@/config/site';

const BLUR_PLACEHOLDER =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjMTExNTFjIi8+PC9zdmc+';

function ProjectCover({ project }: { project: Project }) {
  if (project.coverImage) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-elevated">
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          width={project.coverImage.width}
          height={project.coverImage.height}
          placeholder="blur"
          blurDataURL={BLUR_PLACEHOLDER}
          className="h-full w-full object-cover motion-transition group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  // Honest architectural schematic cover when screenshot is pending in TODO_FOR_OWNER.md
  const nodes = project.caseStudy.architectureNodes.slice(0, 4);
  return (
    <div
      className="flex aspect-[16/10] w-full flex-col justify-between border-b border-border bg-surface-elevated p-4"
      aria-label={`${project.title} architecture preview`}
    >
      <div className="flex items-center justify-between font-mono text-xs text-muted">
        <span>{`${project.number} // ${project.category}`}</span>
        <span>{nodes.length} stages</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {nodes.map((node) => (
          <div
            key={node.label}
            className="rounded-md border border-border bg-surface px-2.5 py-2"
          >
            <div className="font-mono text-xs uppercase text-accent-text">
              {node.type}
            </div>
            <div className="truncate text-xs font-medium text-foreground">
              {node.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const hasLive = isValidExternalUrl(project.live);
  const hasGithub = isValidExternalUrl(project.github);

  return (
    <article className="group card-surface flex flex-col overflow-hidden rounded-xl motion-transition hover:border-border-strong">
      <Link href={`/projects/${project.slug}`} className="block focus-visible:outline-none">
        <ProjectCover project={project} />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-muted">{project.category}</span>
            <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-xs text-accent-text">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {project.status}
            </span>
          </div>

          <h3 className="mb-2 text-[var(--text-h3)] font-semibold tracking-tight text-foreground">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-accent-text motion-transition"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mb-5 text-sm leading-relaxed text-muted">
            {project.outcome}
          </p>
        </div>

        <div>
          <div className="mb-5 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-xs text-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-border pt-4">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text motion-transition hover:underline"
            >
              <span>Case study</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <div className="flex items-center gap-3">
              {hasLive && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-foreground"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live</span>
                </a>
              )}
              {hasGithub && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-foreground"
                >
                  <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Code</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
