'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { searchProjects, SearchExecutionResult } from '@/lib/search';

interface ArchitectureSystem {
  id: string;
  slug: string;
  label: string;
  title: string;
  summary: string;
  stages: { name: string; detail: string }[];
}

const SYSTEMS: ArchitectureSystem[] = [
  {
    id: 'staysmart',
    slug: 'staysmart',
    label: 'StaySmart · Booking & Fallbacks',
    title: 'Concurrent Checkout Lock + Graceful API Fallbacks',
    summary:
      'Next.js App Router + Express REST + Socket.IO + MongoDB. Protects concurrent bookings with a 5-minute checkout lock and keeps search/assistant working when Gemini or Cloudinary keys are absent.',
    stages: [
      { name: 'JWT Auth (15m / 7d)', detail: 'Short-lived access tokens + revocable refresh tokens.' },
      { name: '5-Min Checkout Lock', detail: 'Coordinates concurrent reservations against MongoDB.' },
      { name: 'Gemini / Regex Fallback', detail: 'Natural-language search degrades cleanly to local rules.' },
      { name: 'Socket.IO + PDFKit', detail: 'Room-scoped chat and downloadable booking receipts.' },
    ],
  },
  {
    id: 'copilot',
    slug: 'ai-career-copilot',
    label: 'AI Career Copilot · TF-IDF Engine',
    title: 'In-Process TF-IDF + Cosine Role Matching',
    summary:
      'Express/TypeScript API + MongoDB + Redis. Tokenizes resumes and scores role fit across 5 target company benchmarks using in-process TF-IDF and cosine similarity (41 Jest tests / 13 suites).',
    stages: [
      { name: 'Zod + Upload Guard', detail: 'Strict payload schema validation on resume routes.' },
      { name: 'ATS & Skill-Gap Parser', detail: 'Extracts skills and scores coverage vs 5 company profiles.' },
      { name: 'TF-IDF + Cosine Ranker', detail: 'Deterministic lexical vectors without external vector DBs.' },
      { name: 'MongoDB + Redis', detail: 'Persists profiles/sessions and caches query paths.' },
    ],
  },
  {
    id: 'simplex',
    slug: 'simplex-assembler-emulator',
    label: 'Simplex · 2-Pass C Toolchain',
    title: 'Two-Pass Assembler & 65,536-Word CPU Emulator',
    summary:
      'Pure C systems toolchain: Pass 1 builds the symbol table; Pass 2 resolves forward labels and branch offsets into machine words executed by a 4-register SIMPLEX emulator.',
    stages: [
      { name: 'Pass 1 Symbol Table', detail: 'Maps labels to addresses and flags duplicate definitions.' },
      { name: 'Pass 2 Encoding', detail: 'Resolves branch offsets and validates operands/opcodes.' },
      { name: '64K Memory + Registers', detail: 'Emulates A, B, PC, SP registers and stack/call ops.' },
      { name: 'Execution Tracer', detail: 'Logs instruction decoding and state across 5 .asm tests.' },
    ],
  },
];

export default function ArchitectureExplorer() {
  const [activeId, setActiveId] = useState<string>(SYSTEMS[0].id);
  const [query, setQuery] = useState<string>('');
  const [searchRes, setSearchRes] = useState<SearchExecutionResult | null>(null);

  const active = SYSTEMS.find((s) => s.id === activeId) ?? SYSTEMS[0];

  const runSearch = (q: string) => {
    setQuery(q);
    if (!q.trim()) {
      setSearchRes(null);
      return;
    }
    setSearchRes(searchProjects(q, { limit: 3 }));
  };

  return (
    <div className="space-y-8">
      {/* Architecture Tabs */}
      <div className="card-surface rounded-xl p-5 sm:p-6">
        <div
          className="mb-6 flex flex-wrap gap-2 border-b border-border pb-4"
          role="tablist"
          aria-label="Project architecture walkthroughs"
        >
          {SYSTEMS.map((sys) => {
            const selected = sys.id === active.id;
            return (
              <button
                key={sys.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(sys.id)}
                className={`rounded-md border px-3.5 py-2 font-mono text-xs motion-transition ${
                  selected
                    ? 'border-accent bg-accent-soft text-accent-text font-semibold'
                    : 'border-border bg-background text-muted hover:border-border-strong hover:text-foreground'
                }`}
              >
                {sys.label}
              </button>
            );
          })}
        </div>

        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{active.title}</h3>
            <p className="mt-1.5 max-w-2xl text-sm text-muted">{active.summary}</p>
          </div>
          <Link
            href={`/projects/${active.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-accent-text hover:underline"
          >
            <span>Inspect full spec</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {active.stages.map((stage, idx) => (
            <div
              key={stage.name}
              className="rounded-lg border border-border bg-background p-4"
            >
              <div className="mb-1.5 font-mono text-xs text-accent-text">
                0{idx + 1}
              </div>
              <div className="mb-1 text-sm font-semibold text-foreground">
                {stage.name}
              </div>
              <p className="text-xs leading-relaxed text-muted">{stage.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Honest In-Process TF-IDF Project Finder */}
      <div className="card-surface rounded-xl p-5 sm:p-6">
        <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              In-Process TF-IDF + Cosine Project Matcher
            </h3>
            <p className="text-xs text-muted">
              Runs locally over project specs in TypeScript—no external embedding API.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['Socket.IO checkout', 'TF-IDF Jest', 'Two-pass C assembler'].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => runSearch(preset)}
                className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted motion-transition hover:border-border-strong hover:text-foreground"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <label htmlFor="tfidf-project-search" className="sr-only">
            Match projects using TF-IDF keywords
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="tfidf-project-search"
            type="search"
            value={query}
            onChange={(e) => runSearch(e.target.value)}
            placeholder="Query projects (e.g. Redis, checkout lock, assembly)..."
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted"
          />
        </div>

        {searchRes && (
          <div className="mt-4 space-y-2" aria-live="polite">
            {searchRes.results.length === 0 ? (
              <p className="font-mono text-xs text-muted">
                No project descriptions matched &ldquo;{searchRes.query}&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {searchRes.results.map(({ project, similarityScore, explanation }) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="rounded-lg border border-border bg-background p-3.5 motion-transition hover:border-border-strong"
                  >
                    <div className="mb-1 flex items-center justify-between font-mono text-xs">
                      <span className="font-semibold text-foreground">{project.title}</span>
                      <span className="text-accent-text">
                        {(similarityScore * 100).toFixed(0)}%
                      </span>
                    </div>
                    <p className="text-xs text-muted">{explanation}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
