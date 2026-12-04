# Tech
Last refreshed: 2026-11-07
- Vue 3.5 + TypeScript 5.9, Vite 7, vite-ssg (static build), Vue Router 4, Tailwind 3.4 + PostCSS, GSAP 3, lucide-vue-next, simple-icons, @unhead/vue. `@vueuse/core` is not declared in the current manifest.
- Scripts: `npm run dev` (vite), `npm run build` (vue-tsc -b && vite-ssg build), `npm run preview`.
- Typecheck only via vue-tsc (part of build). No tests, lint, formatter, or CI. strict_tdd=false.
- Conventions: conventional commits; code/comments in English.
- Note: `@unhead/vue` remains in devDependencies but is imported by runtime `usePageSeo`; `@types/gsap` is no longer declared. Stray `"use client"` remains in `useLanguage.ts`.
- `npm run build` passed 2026-11-07 (types, client/SSR bundles and two generated routes), then passed again after correcting About's lead body to 1rem. Generated HTML checks covered metadata uniqueness, canonical, JSON-LD, profile, skill groups, projects and local CV assets; independent SDD verification remains underway. Existing `use client` warning is non-fatal.
- Historical Lighthouse medians (five local-preview runs, 2026-10-01): mobile 94/96/100/100, desktop 100/96/100/100 (Perf/A11y/BP/SEO), mobile LCP 2.60 s. No current performance measurement.
- `cvData.title` and `professionalProfile` drive the stable hero and shared identity. ES/EN work positions remain factual; project evidence fields are optional.
- Typed `skillGroups` separate technologies and competencies while legacy `technicalSkills.languages` remains compatible with About/Freelance. No new package or persistence backend was introduced.
- `usePageSeo` owns route title/description/canonical/OG/Twitter and page JSON-LD; `index.html` retains site-level fallback Person metadata. University is an affiliation, not a completed-degree claim.
- Shared body text is 15/16 px in rem. Opaque text/accent tokens address the old muted contrast gap; 48 modeled pairs passed at least 4.5:1, but rendered pixel contrast and visual regression remain unverified.
- Reduced-motion CSS removes delays, reveals content and overrides smooth scroll; contact checks the preference per interaction, and the hero stops GSAP when reduce is enabled. The avatar remains static until remount if reduce is later disabled.
- SSG defaults to ES; EN content/metadata switch reactively at runtime. Language is not persisted. Browser access is unavailable, so keyboard, viewport, zoom and interactive checks remain pending.
