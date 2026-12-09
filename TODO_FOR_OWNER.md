# Owner Action Items (`TODO_FOR_OWNER.md`)

Everything below is intentionally left out of the live site copy or marked pending so zero facts, links, or screenshots are fabricated.

## 1. Resume PDF Binary (`public/resume.pdf`)
- [ ] Place your compiled PDF file at `public/resume.pdf` (you shared the rendered page image/OCR; the raw `.pdf` binary still needs to be copied into `public/resume.pdf`).
- [ ] Once `public/resume.pdf` exists, set `resume.available: true` in `src/config/profile.ts`.
  - Until then, the **Resume** CTA safely routes to `/recruiter` (the printable one-page summary).

## 2. Production Domain & Environment Variables
- [ ] Set `NEXT_PUBLIC_SITE_URL=https://avinashgumma.vercel.app` in your Vercel deployment environment (and optionally `profile.meta.url` in `src/config/profile.ts`) for canonical URLs, `sitemap.xml`, and `robots.txt`.
- [ ] (Optional) Configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for distributed serverless rate limiting on `/api/contact`.
- [ ] (Optional) Configure `CONTACT_WEBHOOK_URL` to forward contact form submissions to Slack/Discord/Resend, and `GITHUB_TOKEN` to raise GitHub API rate limits.

## 3. Project Screenshots / GIFs
- [ ] Add crisp 16:10 or 16:9 screenshots (`1600x1000` or similar) into `public/projects/`:
  - `public/projects/staysmart.png`
  - `public/projects/ai-career-copilot.png`
  - `public/projects/simplex-assembler-emulator.png`
  - `public/projects/moviemind.png`
  - `public/projects/tradeflow.png`
- [ ] Wire `coverImage` on each project entry in `src/config/projects.ts` (`next/image` with `placeholder="blur"` is ready to render them).

## 4. Repository Links & Contest Date
- [ ] Supply the public GitHub repository URL for **Simplex Assembler & Emulator** (or confirm it stays private).
- [ ] Supply public GitHub repository URLs for **MovieMind** and **TradeFlow** (or confirm they stay private).
- [ ] (Optional) Supply the exact date of **Codeforces Round 1118 (Div. 2)** if you want the contest date displayed alongside Rank 239.

## 5. Additional Skills Omitted Until Proven by a Public Project
Per the portfolio honesty rule (every skill chip links to a proving project), the following resume skills were omitted from the interactive Stack strip because no linked project repo currently demonstrates them:
- [ ] `C++` (add a C++ DSA/systems repo or project entry if you want it listed)
- [ ] `SQL` / `MySQL` (add a relational-DB project entry if you want them listed)
- [ ] `PyTorch` / `FastAPI` / `Linux` (add a proving project entry if you want them listed)
