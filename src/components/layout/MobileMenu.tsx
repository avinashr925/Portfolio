'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { profile } from '@/config/profile';
import { getConfiguredSocials } from '@/config/socials';
import { isResumeConfigured } from '@/config/site';
import { restoreFocus, trapTabKey } from '@/lib/focus';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { name: 'Work', href: '/#work' },
  { name: 'Architecture', href: '/#architecture' },
  { name: 'Proof', href: '/#proof' },
  { name: 'About', href: '/#about' },
  { name: 'Contact', href: '/#contact' },
  { name: 'Recruiter Summary', href: '/recruiter' },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const socials = getConfiguredSocials();
  const hasResume = isResumeConfigured();

  useEffect(() => {
    if (!isOpen) return;

    previousFocus.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    const node = menuRef.current;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (node) trapTabKey(node, e);
    };

    document.addEventListener('keydown', handleKey);
    const timer = window.setTimeout(() => {
      node?.querySelector<HTMLElement>('button')?.focus();
    }, 20);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
      restoreFocus(previousFocus.current);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      tabIndex={-1}
      className="fixed inset-0 z-50 flex flex-col bg-background px-5 py-4"
    >
      <div className="flex h-12 items-center justify-between border-b border-border pb-3">
        <Link
          href="/"
          onClick={onClose}
          className="font-mono text-sm font-bold tracking-widest text-foreground"
        >
          AVINASH.G
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-foreground"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-center gap-4" aria-label="Mobile links">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            onClick={onClose}
            className="text-2xl font-semibold tracking-tight text-foreground motion-transition hover:text-accent-text"
          >
            {link.name}
          </Link>
        ))}
        {hasResume && (
          <a
            href={profile.resume.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="text-2xl font-semibold tracking-tight text-accent-text"
          >
            Resume (PDF)
          </a>
        )}
      </nav>

      <div className="flex flex-wrap gap-4 border-t border-border pt-4">
        {socials.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target={social.external ? '_blank' : undefined}
            rel={social.external ? 'noopener noreferrer' : undefined}
            className="font-mono text-xs uppercase tracking-wider text-muted hover:text-foreground"
          >
            {social.name}
          </a>
        ))}
      </div>
    </div>
  );
}
