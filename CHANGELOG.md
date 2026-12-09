# Changelog — Portfolio Upgrade

## Architecture & Product Decisions
- **Information Architecture**: Streamlined home page into 5 focused Server Component sections (`Hero`, `SelectedWork` capped at 3 featured builds, `HowIWork` merged around real project architectures + project-linked Stack strip, `Proof`, `AboutEducation`, `Contact`). Removed redundant/decorative sections (`AILab`, `Achievements`, `CustomCursor`, `WhatIBuild`, `Systems`, `EngineeringLab`, `Skills`, `Socials`).
- **Static Project Routes**: Replaced client-side `CaseStudyModal` with statically prerendered `/projects/[slug]` routes (`generateStaticParams`), each with an SVG architecture diagram, Verification Matrix (`Verified` / `Config-dependent` / `Planned`), `next/image` preview slot, per-page metadata, dynamic OG image, and `CreativeWork` JSON-LD.
- **Printable Recruiter Route**: Replaced the client-side `RecruiterView` mode toggle with a dedicated `/recruiter` printable one-pager so the default home experience is fast for everyone.

## Visual System, Performance & Trade-offs
- **Refined Technical Dark + Light Theme**: Adopted `#0B0D11` graphite dark / `#F8FAFC` light surfaces with a single emerald accent (`#10B981` dark / `#047857` light) and `Geist` + `JetBrains Mono` via `next/font/google`. Removed grain/grid overlays and multi-color gradients.
- **Bundle & Motion Discipline**: Removed `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `framer-motion`, and `lenis` in favor of an SVG hero schematic and CSS `transform`/`opacity` transitions (`150ms`/`250ms`/`400ms` with `cubic-bezier(0.22, 1, 0.36, 1)`), eliminating main-thread hydration blocking and keeping hero content visible without JS.
- **CSP Trade-off**: Configured strict `Content-Security-Policy` headers in `next.config.ts` (dropping deprecated `X-XSS-Protection`) rather than dynamic nonce-based `src/proxy.ts` so `/`, `/recruiter`, and `/projects/[slug]` remain statically prerendered and CDN-cacheable.
- **Serverless Contact Rate Limiting**: Removed module-level `setInterval` from `/api/contact` and implemented Upstash Redis REST sliding-window rate limiting (`src/lib/rate-limit.ts`) with a bounded per-isolate fallback when Upstash credentials are unset.
