# Progress

## 2026-12-08 — Web audit improvements

- Configured Formspree and an email fallback, published the supplied operator details and
  privacy effective date, and added a submission timeout and retry while retaining input.
- Fixed the hero at 768px and kept both primary links on one line across the tested widths.
  Moved samples and pricing earlier, shortened repeated sections, and added mobile demo links.
- Switched Japanese text to system fonts, removed the Motion runtime, and added responsive
  work images with versioned URLs. Demo pages keep `noindex` and are crawlable.
- Production build, lint, typecheck and format check passed. Playwright passed 31 tests with
  one deliberate skip. Chromium covered eight pages and the 404 at six sizes, plus four
  breakpoint widths for the hero.
- axe-core found no automated WCAG A/AA violations across eight pages at 390px and 1440px.
  Contrast on top of imagery still needs manual confirmation.
- Local mobile Lighthouse 13.7.0 (three runs): performance 98–99, LCP 0.9s, CLS 0 and
  TBT 110–160ms. The earlier audit recorded 58–60, LCP 7.5–7.6s and TBT 550–690ms.
  These are lab results from the static export, taken with simulated mobile throttling.
- Before production launch, verify the final domain, CDN response headers, Formspree
  delivery and Reply-To, and test the site with screen readers on real devices.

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
