import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';
import { profile } from '@/config/profile';
import { isResumeConfigured } from '@/config/site';
import HeroSchematic from '@/components/ui/HeroSchematic';

export function Hero() {
  const hasResume = isResumeConfigured();

  return (
    <section id="top" className="border-b border-border py-16 md:py-24">
      <div className="section-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-accent-text">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>Open to SDE &amp; Applied AI Internships</span>
          </div>

          <h1 className="mb-5 text-[var(--text-display)] font-bold leading-[1.08] tracking-[-0.03em] text-foreground">
            {profile.heroHeadline}
          </h1>

          <p className="mb-8 max-w-2xl font-mono text-xs leading-relaxed text-muted sm:text-sm">
            {profile.heroProofLine}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast motion-transition hover:opacity-90"
            >
              <span>View work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {hasResume ? (
              <a
                href={profile.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-3 text-sm font-medium text-foreground motion-transition hover:bg-surface-elevated"
              >
                <FileText className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>Resume</span>
              </a>
            ) : (
              <Link
                href="/recruiter"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-3 text-sm font-medium text-foreground motion-transition hover:bg-surface-elevated"
              >
                <FileText className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>Resume</span>
              </Link>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <HeroSchematic />
        </div>
      </div>
    </section>
  );
}
