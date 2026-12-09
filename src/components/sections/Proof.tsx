import { ExternalLink } from 'lucide-react';
import { profile } from '@/config/profile';
import { activitiesData } from '@/data/activities';
import { isValidExternalUrl } from '@/config/site';
import { GithubIcon } from '@/components/ui/Icons';

export default function Proof() {
  const hasCodeforces = isValidExternalUrl(profile.socials.codeforces);
  const hasLeetcode = isValidExternalUrl(profile.socials.leetcode);
  const hasGithub = isValidExternalUrl(profile.socials.github);

  return (
    <section id="proof" className="border-b border-border py-16 md:py-24">
      <div className="section-container space-y-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-text">
              03 // Proof &amp; Competitive Standing
            </p>
            <h2 className="text-[var(--text-h2)] font-bold tracking-[-0.025em] text-foreground">
              Verified Competitive &amp; Engineering Milestones
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasCodeforces && (
              <a
                href={profile.socials.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground motion-transition hover:border-border-strong hover:text-accent-text"
              >
                <span>Codeforces</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            {hasLeetcode && (
              <a
                href={profile.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground motion-transition hover:border-border-strong hover:text-accent-text"
              >
                <span>LeetCode</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            {hasGithub && (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground motion-transition hover:border-border-strong hover:text-accent-text"
              >
                <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>@{profile.socials.githubUsername}</span>
              </a>
            )}
          </div>
        </div>

        {/* Verified Stat Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {profile.stats.items.map((stat) => {
            const hasProof = isValidExternalUrl(stat.proofUrl);
            return (
              <div key={stat.id} className="card-surface flex flex-col justify-between rounded-xl p-5 sm:p-6">
                <div>
                  <div className="mb-1 font-mono text-xs uppercase tracking-wider text-muted">
                    {stat.label}
                  </div>
                  <div className="mb-2 font-mono text-3xl font-bold tracking-tight text-foreground">
                    {stat.value}
                  </div>
                  <p className="text-sm text-muted">{stat.detail}</p>
                </div>

                {hasProof && (
                  <a
                    href={stat.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent-text hover:underline"
                  >
                    <span>{stat.proofLabel}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        {/* Activities & Challenges */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {activitiesData.map((activity) => {
            const hasProof = isValidExternalUrl(activity.proofUrl);
            return (
              <div
                key={activity.id}
                className="card-surface flex flex-col justify-between rounded-xl p-5 sm:p-6"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 text-accent-text">
                      {activity.role}
                    </span>
                    <span className="text-muted">{activity.period}</span>
                  </div>
                  <h3 className="mb-1 text-base font-semibold text-foreground">
                    {activity.title}
                  </h3>
                  <div className="mb-3 font-mono text-xs text-muted">
                    {activity.organization}
                  </div>
                  <p className="text-sm leading-relaxed text-muted">
                    {activity.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-border pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {activity.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border bg-background px-2 py-0.5 font-mono text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {hasProof && activity.proofUrl && (
                    <a
                      href={activity.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-accent-text hover:underline"
                    >
                      <span>{activity.proofLabel || 'Verify'}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
