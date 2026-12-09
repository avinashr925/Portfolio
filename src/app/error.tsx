'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle, Home, RotateCcw } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('App-level runtime error:', error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <div className="card-surface w-full max-w-md rounded-xl p-8 text-center">
        <div className="mb-4 inline-flex rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-red-500">
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="mb-2 font-mono text-xs uppercase tracking-widest text-red-500">
          Runtime Exception
        </div>
        <h1 className="mb-2 text-xl font-bold text-foreground">
          Something went wrong
        </h1>
        <p className="mb-6 text-sm text-muted">
          An unexpected rendering error occurred. You can retry or return home.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-contrast"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </div>
        {error.digest && (
          <div className="mt-5 font-mono text-xs text-muted">
            Digest: {error.digest}
          </div>
        )}
      </div>
    </div>
  );
}
