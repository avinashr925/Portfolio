'use client';

import { useState } from 'react';
import { Check, Copy, Send, AlertCircle } from 'lucide-react';
import { submitContactForm, ContactSubmissionResult } from '@/lib/contact';

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground motion-transition hover:border-border-strong"
      aria-label="Copy email address"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
          <span className="text-accent-text">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

export function ContactForm() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '', honeypot: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<ContactSubmissionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const snapshot = { ...formState };
    setIsSubmitting(true);
    setResult({
      success: true,
      status: 'sent',
      message: 'Sending your message...',
    });

    const response = await submitContactForm(snapshot);
    setResult(response);
    setIsSubmitting(false);

    if (response.success) {
      setFormState({ name: '', email: '', message: '', honeypot: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {result && (
        <div
          aria-live="polite"
          className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-xs ${
            result.success
              ? 'border-accent bg-accent-soft text-foreground'
              : 'border-red-500/50 bg-red-500/10 text-foreground'
          }`}
        >
          {result.success ? (
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
          )}
          <div className="space-y-1">
            <p>{result.message}</p>
            {!result.success && result.mailtoUrl && (
              <a href={result.mailtoUrl} className="font-mono text-accent-text underline">
                Open in mail client instead
              </a>
            )}
          </div>
        </div>
      )}

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave empty</label>
        <input
          id="contact-website"
          type="text"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={formState.honeypot}
          onChange={(e) => setFormState({ ...formState, honeypot: e.target.value })}
        />
      </div>

      <div>
        <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs text-muted">
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          maxLength={100}
          value={formState.name}
          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
          placeholder="Jane Doe"
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="mb-1.5 block font-mono text-xs text-muted">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          maxLength={120}
          value={formState.email}
          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
          placeholder="jane@company.com"
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block font-mono text-xs text-muted">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          minLength={10}
          maxLength={3000}
          value={formState.message}
          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
          placeholder="Hi Avinash, reaching out about..."
          className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted"
        />
        <div className="mt-1 flex justify-between font-mono text-xs text-muted">
          <span>Min 10 characters</span>
          <span>{formState.message.length}/3000</span>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-contrast motion-transition hover:opacity-90 disabled:opacity-60"
      >
        <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
