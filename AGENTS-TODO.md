# AGENTS-TODO.md -- Outstanding Work (Project: ehgp.github.io Portfolio)

**Last updated**: 2026-04-09

## Priority 1 (Blocking / Critical)
- [x] (Checked 2026-12-28, done: src/app Next.js 16 export; live site serves _next assets.) Complete Next.js 16 migration -- React codebase implementation is not yet in place despite package.json scripts
- [x] (Checked 2026-12-28, done: src/app has page, about, my-work, contact, resumes.) Implement `src/app` routes: Home, About, My Work, Contact, Resumes (currently only Flask templates exist)
- [x] (Checked 2026-12-28, done: Content lives in src/data/*.ts; no Markdown/Flask content tracked.) Migrate content from Markdown files (`content/home.md`, `content/about.md`, `content/my-work.md`) to Next.js components or MDX
- [x] (Checked 2026-12-28, done: src/theme/mui-theme.ts:7-22 has the palette.) Create MUI v7 theme provider with existing palette: primary `#d390d3`, background `#000`, text `#f5f5f5`, divider `#333`

## Priority 2 (Important)
- [x] (Checked 2026-12-28, done: src/components/eye-sketch.tsx and src/hooks/use-prefers-reduced-motion.ts.) Port `static/sketch.js` eyelid animation to a React client component with `prefers-reduced-motion` fallback
- [ ] (Checked 2026-12-28, corrected: Add a mobile drawer menu; the nav is currently a stacked list on phones.) Implement responsive nav (desktop + mobile hamburger/drawer) matching uppercase typography style
- [ ] (Checked 2026-12-28, corrected: Add the vitest step to next-static-export.yml.) Set up CI/CD: replace Python workflow with Node-based pipeline (checkout, setup-node, npm ci, lint, typecheck, test, build, deploy)
- [ ] (Checked 2026-12-28, corrected: Add theme colour and JSON-LD Person schema to src/app/layout.tsx.) Add SEO metadata exports: canonical URL, og/twitter meta, theme color, favicon links, JSON-LD Person schema
- [x] (Checked 2026-12-28, done: next.config.mjs remotePatterns list.) Configure `next.config.mjs` remote image patterns for GitHub badge providers, Wakatime, visitor badge
- [ ] (Checked 2026-12-28, corrected: GTM/AdSense component is built but loads nothing live: supply NEXT_PUBLIC_GTM_ID and ADSENSE_CLIENT, or drop it.) Implement Google Tag Manager (`GTM-WFF39GD`) and AdSense (`ca-pub-6937005527826464`) via `next/script`
- [x] (Checked 2026-12-28, outdated: Git history is the backup; no .BAK file is tracked.) Create `.BAK` copies of all modified files per compliance requirements in AGENTS.md

## Priority 3 (Nice to Have)
- [ ] Achieve Lighthouse scores >= 95 on desktop and mobile for Performance, Accessibility, Best Practices, SEO
- [ ] Add Framer Motion transitions (fade/slide for section entry, hero underline blink, nav hover sweeps)
- [x] (Checked 2026-12-28, done: src/components/badge-accordion.tsx with src/data/badges.ts.) Build reusable badge grid components for languages/frameworks/tools (currently duplicated HTML)
- [x] Add contact form with reCAPTCHA v3 + Resend (standalone Vercel function) integration using environment-driven config
- [x] (Checked 2026-12-28, done: e2e/navigation.spec.ts (Playwright).) Add Playwright or Cypress smoke tests for navigation routing
- [ ] Implement accessible focus states, alt text, and keyboard navigation on all interactive elements

## Backlog
- [x] (Checked 2026-12-28, done: No Flask files tracked (only _build/CNAME).) Archive Flask files under `legacy/flask/` once Next.js deployment is verified
- [ ] Replace static badge images with dynamically fetched badges from GitHub APIs
- [ ] Add dark/light mode toggle (currently monochrome-only)
- [x] (Checked 2026-12-28, done: Live /sitemap.xml and /robots.txt answer 200.) Implement sitemap.xml and robots.txt generation
- [x] (Checked 2026-12-28, done: src/components/wakatime-card.tsx.) Add Wakatime stats component with responsive embed wrapper
- [x] (Checked 2026-12-28, outdated: Vercel dependency removed (commit 3d7f9ff); site is GitHub Pages.) Consider Vercel deployment as alternative to GitHub Pages
