import Link from 'next/link';
import { Home } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main id="main-content" className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="card-surface w-full max-w-md rounded-xl p-8 text-center">
          <div className="mb-2 font-mono text-xs uppercase tracking-widest text-accent-text">
            HTTP 404 · Page Not Found
          </div>
          <h1 className="mb-3 text-2xl font-bold tracking-tight text-foreground">
            Route Not Found
          </h1>
          <p className="mb-6 text-sm text-muted">
            The requested path does not exist. Return home or browse selected engineering case studies.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-contrast"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Return home</span>
            </Link>
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground"
            >
              <span>View work</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
