# Progress

## 2026-12-08 — Initial build

Done

- Design system (docs/DESIGN_SYSTEM.md), wordmark + favicon + OG image
- Pages: `/`, `/works/`, `/works/axis/`, `/works/lumina/`, `/contact/`, `/privacy/` (draft), 404
- Two working demo sites: `/demo/axis/`, `/demo/lumina/` (noindex, disclosure bar, non-functional reserve buttons)
- Contact form: validation, a11y errors, honeypot; disabled until `NEXT_PUBLIC_FORM_ENDPOINT` is set
- SEO: per-page metadata, canonical, OG, sitemap.xml, robots.txt, FAQPage JSON-LD
- CI: lint, typecheck, format check, build, Playwright E2E
- `scripts/flatten-segments.mjs` — works around Next 16 export writing segment prefetch files as nested
  folders while the client requests dot-joined names (otherwise 404s on static hosts)

Verification (local, production build, Windows, headless Chromium, Lighthouse simulated throttling)

- E2E: 29 passed, 1 skipped (mobile-menu test skipped on desktop project by design)
- Lighthouse mobile: / 82–88 perf (LCP ~2.1s, TBT 390–650ms — varies run to run), /works/ 98–99,
  /works/axis/ 98, /contact/ 92, /privacy/ 90, demos 91–98. A11y / Best Practices: 100. SEO: 100
  (demos 66 by design: noindex).
- Lighthouse desktop: 94–100 perf on all pages.
- These are lab numbers. Field Core Web Vitals (INP etc.) need real-user data after launch.

Open

- Form service + real delivery test; operator info; privacy policy review; final domain
- Home mobile TBT: main cost is hydration + ~180KB CSS (Zen Kaku Gothic unicode-range @font-face rules).
  Option: subset the Japanese font or self-host fewer ranges.

## 2026-12-23 — Business info filled in

- Operator shown as CONVERT STUDIO; no social accounts; prices and production terms confirmed by the owner
- Contact form enabled via Formspree; production URL set to the workers.dev address
- Privacy policy names Formspree, dated 2026-12-23
- Open: real inquiry delivery test on the live site
