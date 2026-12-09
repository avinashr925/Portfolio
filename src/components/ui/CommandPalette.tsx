'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  ExternalLink,
  User,
  Briefcase,
  Mail,
  FileText,
  X,
  Home,
  Trophy,
  Layers,
  type LucideIcon,
} from 'lucide-react';
import { projectsConfig } from '@/config/projects';
import { profile } from '@/config/profile';
import { isEmailConfigured, isResumeConfigured, isValidExternalUrl } from '@/config/site';
import { restoreFocus, trapTabKey } from '@/lib/focus';

type PaletteAction =
  | { type: 'route'; path: string }
  | { type: 'link'; url: string }
  | { type: 'email'; address: string };

interface PaletteItem {
  id: string;
  title: string;
  category: string;
  icon: LucideIcon;
  action: PaletteAction;
  badge?: string;
}

function getPaletteItems(): PaletteItem[] {
  const list: PaletteItem[] = [
    { id: 'home', title: 'Home', category: 'Navigation', icon: Home, action: { type: 'route', path: '/' } },
    { id: 'nav-work', title: 'Selected Work', category: 'Navigation', icon: Briefcase, action: { type: 'route', path: '/#work' } },
    { id: 'nav-arch', title: 'How I Work & Stack', category: 'Navigation', icon: Layers, action: { type: 'route', path: '/#architecture' } },
    { id: 'nav-proof', title: 'Proof & Competitive Stats', category: 'Navigation', icon: Trophy, action: { type: 'route', path: '/#proof' } },
    { id: 'nav-about', title: 'About & Education', category: 'Navigation', icon: User, action: { type: 'route', path: '/#about' } },
    { id: 'nav-contact', title: 'Contact', category: 'Navigation', icon: Mail, action: { type: 'route', path: '/#contact' } },
    { id: 'nav-recruiter', title: 'Recruiter Summary (One-Pager)', category: 'Pages', icon: FileText, action: { type: 'route', path: '/recruiter' } },
  ];

  projectsConfig.forEach((proj) => {
    list.push({
      id: `proj-${proj.id}`,
      title: proj.title,
      category: 'Case Studies',
      icon: Briefcase,
      action: { type: 'route', path: `/projects/${proj.slug}` },
      badge: proj.number,
    });
  });

  if (isResumeConfigured()) {
    list.push({
      id: 'act-resume',
      title: 'Resume PDF',
      category: 'Actions',
      icon: FileText,
      action: { type: 'link', url: profile.resume.url },
      badge: 'PDF',
    });
  }

  const socialTargets: Array<{ id: string; title: string; url: string }> = [
    { id: 'github', title: 'GitHub', url: profile.socials.github },
    { id: 'linkedin', title: 'LinkedIn', url: profile.socials.linkedin },
    { id: 'codeforces', title: 'Codeforces', url: profile.socials.codeforces },
    { id: 'leetcode', title: 'LeetCode', url: profile.socials.leetcode },
  ];

  socialTargets.forEach((social) => {
    if (!isValidExternalUrl(social.url)) return;
    list.push({
      id: `soc-${social.id}`,
      title: social.title,
      category: 'Profiles',
      icon: ExternalLink,
      action: { type: 'link', url: social.url },
    });
  });

  if (isEmailConfigured()) {
    list.push({
      id: 'soc-email',
      title: `Email (${profile.socials.email})`,
      category: 'Contact',
      icon: Mail,
      action: { type: 'email', address: profile.socials.email },
    });
  }

  return list;
}

const allPaletteItems = getPaletteItems();

export default function CommandPalette() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setSelectedIndex(0);
    restoreFocus(previousFocus.current);
  }, []);

  const executeItem = useCallback(
    (item: PaletteItem) => {
      setIsOpen(false);
      setQuery('');
      setSelectedIndex(0);
      restoreFocus(previousFocus.current);

      switch (item.action.type) {
        case 'route':
          router.push(item.action.path);
          break;
        case 'link':
          window.open(item.action.url, '_blank', 'noopener,noreferrer');
          break;
        case 'email':
          window.location.href = `mailto:${item.action.address}`;
          break;
      }
    },
    [router]
  );

  const filteredItems = useMemo(() => {
    if (!query.trim()) return allPaletteItems;
    const q = query.toLowerCase();
    return allPaletteItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable) {
          return;
        }
        e.preventDefault();
        setIsOpen((prev) => {
          if (!prev) {
            previousFocus.current = document.activeElement as HTMLElement | null;
          }
          return !prev;
        });
        return;
      }

      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(filteredItems.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(
          (prev) =>
            (prev - 1 + Math.max(filteredItems.length, 1)) % Math.max(filteredItems.length, 1)
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const selected = filteredItems[selectedIndex];
        if (selected) executeItem(selected);
      }
    };

    const handleCustomOpen = () => {
      previousFocus.current = document.activeElement as HTMLElement | null;
      setIsOpen(true);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-command-palette', handleCustomOpen);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-command-palette', handleCustomOpen);
    };
  }, [isOpen, filteredItems, selectedIndex, close, executeItem]);

  useEffect(() => {
    if (!isOpen) return;
    const node = dialogRef.current;
    if (!node) return;
    const onKey = (e: KeyboardEvent) => trapTabKey(node, e);
    node.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      node.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>('[data-selected="true"]');
    el?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex, filteredItems]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={close}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-palette-title"
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-border-strong bg-surface shadow-[var(--shadow-overlay)]"
      >
        <h2 id="command-palette-title" className="sr-only">
          Command palette
        </h2>

        <div className="flex items-center border-b border-border px-4 py-3">
          <Search className="mr-3 h-4 w-4 text-muted" aria-hidden="true" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to project, section, or profile..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
            aria-label="Search commands"
            aria-controls="command-palette-list"
          />
          <button
            type="button"
            onClick={close}
            className="ml-2 rounded-md p-1.5 text-muted hover:bg-surface-elevated hover:text-foreground"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div id="command-palette-list" ref={listRef} role="listbox" className="max-h-80 overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted">
              No matching results for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const Icon = item.icon;
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  data-selected={isSelected}
                  onClick={() => executeItem(item)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm motion-transition ${
                    isSelected
                      ? 'border-accent bg-accent-soft text-accent-text'
                      : 'border-transparent text-foreground hover:bg-surface-elevated'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.title}</span>
                  </div>
                  <span className="ml-3 shrink-0 font-mono text-xs text-muted">
                    {item.badge ?? item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-surface-elevated px-4 py-2 font-mono text-xs text-muted">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
}
