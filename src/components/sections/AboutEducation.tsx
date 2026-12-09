import { profile } from '@/config/profile';

const PRINCIPLES = [
  {
    title: 'Evidence Over Claims',
    description:
      'Keep documentation tied directly to implemented code—TF-IDF where it is TF-IDF, explicit fallback paths where external keys are optional.',
  },
  {
    title: 'Invariants First',
    description:
      'Enforce correctness at data boundaries: 5-minute checkout locks in StaySmart, Zod + 41 Jest tests in AI Career Copilot, symbol-table checks in Simplex.',
  },
];

export default function AboutEducation() {
  const { education } = profile;

  return (
    <section id="about" className="border-b border-border py-16 md:py-24">
      <div className="section-container">
        <div className="mb-10">
          <p className="mb-2 font-mono text-xs uppercase tracking-wider text-accent-text">
            04 // About &amp; Education
          </p>
          <h2 className="text-[var(--text-h2)] font-bold tracking-[-0.025em] text-foreground">
            Background &amp; Coursework
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="card-surface space-y-5 rounded-xl p-6 lg:col-span-6">
            {profile.bio.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-muted sm:text-base">
                {paragraph}
              </p>
            ))}

            <div className="grid grid-cols-1 gap-3 border-t border-border pt-5 sm:grid-cols-2">
              {PRINCIPLES.map((item, i) => (
                <div key={item.title} className="rounded-lg border border-border bg-background p-4">
                  <div className="mb-1 font-mono text-xs text-accent-text">
                    0{i + 1} · {item.title}
                  </div>
                  <p className="text-xs leading-relaxed text-muted">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface flex flex-col justify-between space-y-6 rounded-xl p-6 lg:col-span-6">
            <div>
              <div className="mb-1 font-mono text-xs uppercase tracking-wider text-accent-text">
                {education.period}
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                {education.institution}
              </h3>
              <p className="mt-1 text-sm text-muted">
                {education.degree} in {education.field}
              </p>

              <div className="mt-5">
                <div className="mb-2.5 font-mono text-xs uppercase tracking-wider text-muted">
                  Relevant Coursework
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-foreground"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold text-foreground">
                    {education.secondary.institution}
                  </div>
                  <div className="text-xs text-muted">
                    {education.secondary.degree} · {education.secondary.field}
                  </div>
                </div>
                <div className="font-mono text-xs text-accent-text">
                  {education.secondary.score} ({education.secondary.period})
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
