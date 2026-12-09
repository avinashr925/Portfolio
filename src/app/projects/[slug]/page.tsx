import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ExternalLink,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { projectsConfig, getProjectBySlug } from '@/config/projects';
import { getSiteUrl, isValidExternalUrl } from '@/config/site';
import { profile } from '@/config/profile';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ArchitectureDiagram from '@/components/projects/ArchitectureDiagram';
import { GithubIcon } from '@/components/ui/Icons';

const BLUR_PLACEHOLDER =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjEwIiBmaWxsPSIjMTExNTFjIi8+PC9zdmc+';

export function generateStaticParams() {
  return projectsConfig.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }

  const siteUrl = getSiteUrl();
  const canonical = siteUrl ? `${siteUrl}/projects/${project.slug}` : undefined;

  return {
    title: `${project.title} — ${profile.displayName}`,
    description: project.outcome,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: 'article',
      title: `${project.title} — Case Study`,
      description: project.outcome,
      url: canonical,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Case Study`,
      description: project.outcome,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasGithub = isValidExternalUrl(project.github);
  const hasLive = isValidExternalUrl(project.live);
  const siteUrl = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: project.subtitle,
    description: project.outcome,
    author: {
      '@type': 'Person',
      name: profile.displayName,
    },
    url: siteUrl ? `${siteUrl}/projects/${project.slug}` : undefined,
    codeRepository: hasGithub ? project.github : undefined,
    keywords: project.technologies.join(', '),
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Navbar />

      <main id="main-content" className="py-12 md:py-16">
        <article className="section-container max-w-4xl space-y-12">
          {/* Breadcrumb / Back */}
          <div>
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 font-mono text-xs text-muted motion-transition hover:text-accent-text"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Selected Work</span>
            </Link>
          </div>

          {/* Header */}
          <header className="space-y-5 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="text-accent-text">
                {`${project.number} // ${project.category}`}
              </span>
              <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-foreground">
                {project.status}
              </span>
            </div>

            <h1 className="text-[var(--text-display)] font-bold leading-[1.1] tracking-[-0.03em] text-foreground">
              {project.title}
            </h1>

            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {project.outcome}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {project.caseStudy.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {hasLive && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-contrast motion-transition hover:opacity-90"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live deployment</span>
                </a>
              )}
              {hasGithub ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-foreground motion-transition hover:bg-surface-elevated"
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  <span>Source repository</span>
                </a>
              ) : (
                <span className="rounded-lg border border-border bg-surface px-3.5 py-2 font-mono text-xs text-muted">
                  Repository: Private / Pending publication
                </span>
              )}
            </div>
          </header>

          {/* Screenshot / GIF slot */}
          <section aria-labelledby="preview-heading" className="space-y-3">
            <h2 id="preview-heading" className="font-mono text-xs uppercase tracking-wider text-muted">
              Product Preview
            </h2>
            {project.coverImage ? (
              <div className="card-surface overflow-hidden rounded-xl">
                <Image
                  src={project.coverImage.src}
                  alt={project.coverImage.alt}
                  width={project.coverImage.width}
                  height={project.coverImage.height}
                  placeholder="blur"
                  blurDataURL={BLUR_PLACEHOLDER}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
            ) : (
              <div className="card-surface flex flex-col items-start justify-between gap-2 rounded-xl p-5 sm:flex-row sm:items-center">
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    Screenshot / Walkthrough GIF Slot
                  </div>
                  <p className="text-xs text-muted">
                    Staged for capture in <code className="font-mono">public/projects/{project.slug}.png</code> (see <code className="font-mono">TODO_FOR_OWNER.md</code>).
                  </p>
                </div>
                {hasLive && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-accent-text hover:underline"
                  >
                    <span>Inspect live app</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </section>

          {/* Honesty / Verification Matrix */}
          <section aria-labelledby="verification-heading" className="card-surface space-y-4 rounded-xl p-5 sm:p-6">
            <h2 id="verification-heading" className="font-mono text-xs uppercase tracking-wider text-foreground">
              Verification Breakdown
            </h2>

            <div className="space-y-4 text-sm">
              <div>
                <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold text-accent-text">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Verified</span>
                </div>
                <ul className="list-disc space-y-1 pl-5 text-muted">
                  {project.caseStudy.verificationBreakdown.verified.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {project.caseStudy.verificationBreakdown.configDependent &&
                project.caseStudy.verificationBreakdown.configDependent.length > 0 && (
                  <div className="border-t border-border pt-4">
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                      <span>Config-Dependent</span>
                    </div>
                    <ul className="list-disc space-y-1 pl-5 text-muted">
                      {project.caseStudy.verificationBreakdown.configDependent.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

              {project.caseStudy.verificationBreakdown.planned &&
                project.caseStudy.verificationBreakdown.planned.length > 0 && (
                  <div className="border-t border-border pt-4">
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold text-muted">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      <span>What&apos;s Next / Planned</span>
                    </div>
                    <ul className="list-disc space-y-1 pl-5 text-muted">
                      {project.caseStudy.verificationBreakdown.planned.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>
          </section>

          {/* Problem & My Role */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="card-surface rounded-xl p-6">
              <h2 className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-text">
                01 · Problem
              </h2>
              <p className="text-sm leading-relaxed text-muted">{project.caseStudy.problem}</p>
            </div>
            <div className="card-surface rounded-xl p-6">
              <h2 className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-text">
                02 · My Role
              </h2>
              <p className="text-sm leading-relaxed text-muted">{project.caseStudy.role}</p>
            </div>
          </section>

          {/* SVG Architecture Diagram */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent-text">
              03 · Architecture Diagram
            </h2>
            <p className="text-sm leading-relaxed text-muted">{project.caseStudy.approach}</p>
            <ArchitectureDiagram nodes={project.caseStudy.architectureNodes} title={project.title} />
          </section>

          {/* Implementation & Pipeline */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="card-surface rounded-xl p-6">
              <h2 className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-text">
                04 · Implementation
              </h2>
              <p className="text-sm leading-relaxed text-muted">{project.caseStudy.implementation}</p>
            </div>
            <div className="card-surface rounded-xl p-6">
              <h2 className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-text">
                05 · Retrieval / AI Scope
              </h2>
              <p className="text-sm leading-relaxed text-muted">{project.caseStudy.aiPipeline}</p>
            </div>
          </section>

          {/* Key Decisions & Trade-offs */}
          <section className="card-surface space-y-4 rounded-xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent-text">
              06 · Key Decisions &amp; Trade-offs
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-muted">
              <p>
                <strong className="text-foreground">Challenges:</strong> {project.caseStudy.challenges}
              </p>
              <p>
                <strong className="text-foreground">Trade-off:</strong> {project.caseStudy.tradeoffs}
              </p>
            </div>
          </section>

          {/* Data Models & API */}
          {(project.caseStudy.dataModels?.length || project.caseStudy.apiDesign?.length) && (
            <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.caseStudy.dataModels && (
                <div className="card-surface space-y-4 rounded-xl p-6">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-accent-text">
                    07 · Data Models
                  </h2>
                  <div className="space-y-3">
                    {project.caseStudy.dataModels.map((model) => (
                      <div key={model.name} className="rounded-lg border border-border bg-background p-3.5">
                        <div className="font-mono text-xs font-semibold text-foreground">{model.name}</div>
                        <p className="mt-1 text-xs text-muted">{model.description}</p>
                        <div className="mt-2 font-mono text-xs text-muted">
                          {model.fields.join(' · ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.caseStudy.apiDesign && (
                <div className="card-surface space-y-4 rounded-xl p-6">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-accent-text">
                    08 · Interfaces &amp; Endpoints
                  </h2>
                  <div className="space-y-3">
                    {project.caseStudy.apiDesign.map((ep) => (
                      <div key={ep.endpoint} className="rounded-lg border border-border bg-background p-3.5">
                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className="rounded bg-accent-soft px-2 py-0.5 font-semibold text-accent-text">
                            {ep.method}
                          </span>
                          <span className="text-foreground">{ep.endpoint}</span>
                        </div>
                        <p className="mt-1.5 text-xs text-muted">{ep.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Security & Setup */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.caseStudy.securityReliability && (
              <div className="card-surface rounded-xl p-6">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-text">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Reliability &amp; Invariants</span>
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  {project.caseStudy.securityReliability}
                </p>
              </div>
            )}

            {project.caseStudy.reproducibleSetup && (
              <div className="card-surface rounded-xl p-6">
                <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent-text">
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                  <span>Reproducible Setup</span>
                </div>
                <p className="font-mono text-xs leading-relaxed text-muted">
                  {project.caseStudy.reproducibleSetup}
                </p>
              </div>
            )}
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
