import Link from 'next/link';
import { profile } from '@/config/profile';
import { getConfiguredSocials } from '@/config/socials';
import { Code2, Mail, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import type { ComponentType, SVGProps } from 'react';

const iconMap: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  leetcode: Code2,
  codeforces: Terminal,
  mail: Mail,
};

export default function Footer() {
  const socials = getConfiguredSocials();

  return (
    <footer className="border-t border-border bg-surface py-12 text-muted">
      <div className="section-container">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-center">
          <div>
            <Link
              href="/"
              className="font-mono text-sm font-bold tracking-widest text-foreground"
            >
              {profile.displayName.toUpperCase()}
            </Link>
            <p className="mt-2 max-w-md text-sm text-muted">
              {profile.headline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {socials.map((social) => {
              const Icon = iconMap[social.icon] || Mail;
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 font-mono text-xs text-muted motion-transition hover:border-border-strong hover:text-foreground"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{social.name}</span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {profile.displayName} · IIT Patna CSE
          </div>
          <div className="flex items-center gap-4">
            <Link href="/recruiter" className="hover:text-foreground">
              Recruiter Summary
            </Link>
            <a href="#top" className="hover:text-foreground">
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
