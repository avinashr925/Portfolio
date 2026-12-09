'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search } from 'lucide-react';
import { MobileMenu } from './MobileMenu';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';
import { profile } from '@/config/profile';
import { isResumeConfigured, isValidExternalUrl } from '@/config/site';

const navLinks = [
  { name: 'Work', href: '/#work', sectionId: 'work' },
  { name: 'Architecture', href: '/#architecture', sectionId: 'architecture' },
  { name: 'Proof', href: '/#proof', sectionId: 'proof' },
  { name: 'About', href: '/#about', sectionId: 'about' },
  { name: 'Contact', href: '/#contact', sectionId: 'contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const hasResume = isResumeConfigured();
  const hasGithub = isValidExternalUrl(profile.socials.github);
  const hasLinkedin = isValidExternalUrl(profile.socials.linkedin);

  useEffect(() => {
    if (pathname !== '/') return;

    const sectionIds = navLinks.map((l) => l.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const handleCommandOpen = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  const isHome = pathname === '/';
  const isRecruiter = pathname === '/recruiter';
  const isProject = pathname.startsWith('/projects/');
  const currentSection = isHome ? activeSection : '';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="section-container flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="font-mono text-sm font-bold tracking-widest text-foreground motion-transition hover:text-accent-text"
          >
            AVINASH.G
          </Link>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const isCurrent =
                (isHome && currentSection === link.sectionId) ||
                (isProject && link.sectionId === 'work');
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`text-sm font-medium motion-transition ${
                    isCurrent
                      ? 'text-accent-text underline decoration-accent underline-offset-8'
                      : 'text-muted hover:text-foreground'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <Link
              href="/recruiter"
              aria-current={isRecruiter ? 'page' : undefined}
              className={`rounded-md border px-2.5 py-1 font-mono text-xs motion-transition ${
                isRecruiter
                  ? 'border-accent bg-accent-soft text-accent-text'
                  : 'border-border bg-surface text-muted hover:border-border-strong hover:text-foreground'
              }`}
            >
              Summary
            </Link>

            {hasResume && (
              <a
                href={profile.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-muted motion-transition hover:text-foreground"
              >
                Resume
              </a>
            )}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {hasGithub && (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-muted motion-transition hover:border-border-strong hover:text-foreground"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            )}
            {hasLinkedin && (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-muted motion-transition hover:border-border-strong hover:text-foreground"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            )}

            <ThemeToggle />

            <button
              type="button"
              onClick={handleCommandOpen}
              className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-surface px-3 font-mono text-xs text-muted motion-transition hover:border-border-strong hover:text-foreground"
              title="Open command palette (⌘K)"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Search</span>
              <kbd className="rounded border border-border px-1 text-xs">⌘K</kbd>
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-foreground"
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
}
