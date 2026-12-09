import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, FileText, Mail } from 'lucide-react';
import { profile } from '@/config/profile';
import { featuredProjects } from '@/config/projects';
import { skillCategories } from '@/data/skills';
import { activitiesData } from '@/data/activities';
import { getSiteUrl, isEmailConfigured, isResumeConfigured, isValidExternalUrl } from '@/config/site';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export function generateMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  return {
    title: `Recruiter Summary — ${profile.displayName}`,
    description: profile.summary,
    alternates: siteUrl ? { canonical: `${siteUrl}/recruiter` } : undefined,
  };
}

export default function RecruiterSummaryPage() {
  const hasResume = isResumeConfigured();
  const hasEmail = isEmailConfigured();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main id="main-content" className="py-10 md:py-16">
        <div className="section-container max-w-4xl space-y-8">
          <div className="no-print flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-accent-text"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to portfolio</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              {hasResume && (
                <a
                  href={profile.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-accent-contrast"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              )}
              {hasEmail && (
                <a
                  href={`mailto:${profile.socials.email}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-medium text-foreground"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{profile.socials.email}</span>
                </a>
              )}
            </div>
          </div>

          <div className="card-surface space-y-8 rounded-xl p-6 sm:p-10">
            {/* Header */}
            <header className="border-b border-border pb-6">
              <div className="font-mono text-xs uppercase tracking-wider text-accent-text">
                Candidate Summary · Printable One-Pager
              </div>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">
                {profile.displayName}
              </h1>
              <p className="mt-1 text-sm text-muted">{profile.headline}</p>

              <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-muted">
                {hasEmail && (
                  <a href={`mailto:${profile.socials.email}`} className="hover:text-foreground">
                    {profile.socials.email}
                  </a>
                )}
                {isValidExternalUrl(profile.socials.github) && (
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground"
                  >
                    GitHub (@{profile.socials.githubUsername})
                  </a>
                )}
                {isValidExternalUrl(profile.socials.linkedin) && (
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground"
                  >
                    LinkedIn
                  </a>
                )}
                {isValidExternalUrl(profile.socials.codeforces) && (
                  <a
                    href={profile.socials.codeforces}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground"
                  >
                    Codeforces (1449)
                  </a>
                )}
                {isValidExternalUrl(profile.socials.leetcode) && (
                  <a
                    href={profile.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground"
                  >
                    LeetCode
                  </a>
                )}
              </div>
            </header>

            {/* Education */}
            <section className="space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent-text">
                Education
              </h2>
              <div className="flex flex-wrap justify-between gap-2 text-sm">
                <div>
                  <div className="font-semibold text-foreground">{profile.education.institution}</div>
                  <div className="text-muted">
                    {profile.education.degree} in {profile.education.field}
                  </div>
                </div>
                <div className="font-mono text-xs text-muted">{profile.education.period}</div>
              </div>
              <p className="text-xs text-muted">
                Coursework: {profile.education.coursework.join(', ')}
              </p>
              <div className="flex flex-wrap justify-between gap-2 pt-1 text-xs text-muted">
                <span>
                  {profile.education.secondary.institution} — {profile.education.secondary.degree} ({profile.education.secondary.score})
                </span>
                <span className="font-mono">{profile.education.secondary.period}</span>
              </div>
            </section>

            {/* Selected Projects */}
            <section className="space-y-4 border-t border-border pt-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent-text">
                Selected Engineering Work
              </h2>
              <div className="space-y-4">
                {featuredProjects.map((project) => (
                  <div key={project.id} className="rounded-lg border border-border bg-background p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-sm font-semibold text-foreground hover:text-accent-text"
                      >
                        {project.title} — {project.subtitle}
                      </Link>
                      <div className="flex items-center gap-3 font-mono text-xs">
                        {isValidExternalUrl(project.live) && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-accent-text hover:underline"
                          >
                            <span>Live</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                        {isValidExternalUrl(project.github) && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted hover:text-foreground"
                          >
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{project.outcome}</p>
                    <p className="mt-1.5 font-mono text-xs text-muted">
                      Stack: {project.technologies.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Verified Stack */}
            <section className="space-y-3 border-t border-border pt-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent-text">
                Project-Verified Technical Stack
              </h2>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {skillCategories.map((cat) => (
                  <div key={cat.name} className="text-xs">
                    <span className="font-mono font-semibold text-foreground">{cat.name}: </span>
                    <span className="text-muted">{cat.skills.map((s) => s.name).join(', ')}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Competitive & Achievements */}
            <section className="space-y-3 border-t border-border pt-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent-text">
                Achievements &amp; Competitive Standing
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 text-xs text-muted">
                <li>
                  <strong className="text-foreground">Codeforces Specialist (1449)</strong> — Rank 239 in Codeforces Round 1118 (Div. 2).
                </li>
                <li>
                  <strong className="text-foreground">500+ algorithmic problems solved</strong> across LeetCode and Codeforces.
                </li>
                <li>
                  <strong className="text-foreground">JEE Advanced</strong> — OBC Category Rank 892.
                </li>
                {activitiesData
                  .filter((a) => a.id !== 'competitive-programming')
                  .map((act) => (
                    <li key={act.id}>
                      <strong className="text-foreground">{act.title}</strong> ({act.role}) — {act.description}
                    </li>
                  ))}
              </ul>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
