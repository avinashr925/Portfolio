import { Mail, ArrowUpRight } from 'lucide-react';
import { profile } from '@/config/profile';
import { isEmailConfigured, isValidExternalUrl } from '@/config/site';
import { CopyEmailButton, ContactForm } from './ContactForm';

export default function Contact() {
  const hasEmail = isEmailConfigured();
  const email = hasEmail ? profile.socials.email : '';
  const hasLinkedin = isValidExternalUrl(profile.socials.linkedin);
  const hasGithub = isValidExternalUrl(profile.socials.github);

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="section-container">
        <div className="mb-10">
          <p className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-text">
            05 // Contact
          </p>
          <h2 className="text-[var(--text-h2)] font-bold tracking-[-0.025em] text-foreground">
            Get in Touch
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="card-surface flex flex-col justify-between space-y-6 rounded-xl p-6 lg:col-span-5">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-accent-text">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Direct Channels</span>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-muted">
                Looking for Summer / Fall SDE or Applied AI internships. Feel free to email directly or send a note through the form.
              </p>

              {hasEmail && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background p-3">
                    <span className="truncate font-mono text-xs text-foreground">
                      {email}
                    </span>
                    <CopyEmailButton email={email} />
                  </div>

                  <a
                    href={`mailto:${email}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground motion-transition hover:border-accent"
                  >
                    <span>Open mail client</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3 border-t border-border pt-4 font-mono text-xs">
              {hasLinkedin && (
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted hover:text-foreground"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {hasGithub && (
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-muted hover:text-foreground"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="card-surface rounded-xl p-6 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
