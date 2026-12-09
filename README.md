# Avinash Gumma — Personal Portfolio

**Live Portfolio:** [https://avinashgumma.vercel.app](https://avinashgumma.vercel.app)

Personal engineering portfolio for **Avinash Gumma** (B.Tech CSE, IIT Patna, 2024–2028), built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling & Typography**: Tailwind CSS v4 (`@theme` tokens, light/dark system themes with zero-flash toggle) + `next/font/google` (`Geist` & `JetBrains Mono`)
- **Testing & Quality**: Node native test runner (`tests/*.test.mjs` importing real TS modules), Playwright + `@axe-core/playwright`, ESLint, `tsc --noEmit`

## Project Structure

- `src/config/profile.ts` — bio, education, verified competitive stats, social links, resume flag
- `src/config/projects.ts` — project case studies, architectures, data models, verification breakdown (`Verified` / `Config-dependent` / `Planned`)
- `src/data/skills.ts` — project-backed skill chips (every chip links to a proving `/projects/[slug]`)
- `src/data/activities.ts` — competitive programming and challenge records
- `src/app/projects/[slug]/page.tsx` — statically generated project case study pages (`generateStaticParams`) + dynamic `opengraph-image.tsx`
- `src/app/recruiter/page.tsx` — printable one-page recruiter summary
- `src/app/api/contact/route.ts` — validated contact endpoint with honeypot + serverless Upstash REST rate limiting

## Scripts

```bash
npm run dev        # Start local dev server
npm run lint       # Run ESLint
npm run typecheck  # Run tsc --noEmit
npm test           # Run unit tests against real src/ modules
npm run build      # Production build (next build --webpack)
npm run test:e2e   # Run Playwright smoke & axe-core accessibility suite
```

## Environment Variables

Copy `.env.example` to `.env.local`:

- `NEXT_PUBLIC_SITE_URL` — canonical production origin (used for `metadataBase`, canonical links, `sitemap.xml`, `robots.txt`)
- `NEXT_PUBLIC_CONTACT_ENDPOINT` — optional override for contact POST endpoint (defaults to `/api/contact`)
- `CONTACT_WEBHOOK_URL` — optional Slack/Discord/Resend webhook target for contact form submissions
- `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` — optional Upstash Redis REST credentials for distributed serverless rate limiting on `/api/contact`
- `GITHUB_TOKEN` — optional token to raise GitHub API rate limits

## Editing Content

1. Update profile details, links, or resume status in `src/config/profile.ts`.
2. Add or edit case studies in `src/config/projects.ts` (keep `Verified` / `Config-dependent` / `Planned` honest).
3. See `TODO_FOR_OWNER.md` for remaining owner assets (e.g., `public/resume.pdf` binary and project screenshots).

## Deployment

Deploy directly on Vercel (`next build --webpack` / `next start`). Set `NEXT_PUBLIC_SITE_URL` and optional Upstash/webhook environment variables in Project Settings.
