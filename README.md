# CONVERT STUDIO

Official website of CONVERT STUDIO, a Web design & LP production studio.
「見られるサイトから、選ばれるサイトへ。」

Static-first Next.js (App Router) site, exported to plain HTML in `out/` and intended for
Cloudflare Pages.

## Status

**Pre-launch.** The contact form is disabled until a form endpoint is configured, and the
privacy policy is a draft. See [Before launch](#before-launch).

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS 4 ·
Motion (LazyMotion) · Lucide React · ESLint · Prettier · Playwright · GitHub Actions

## Commands

| Command                                       | What it does                                                                         |
| --------------------------------------------- | ------------------------------------------------------------------------------------ |
| `npm run dev`                                 | Dev server at http://localhost:3000                                                  |
| `npm run build`                               | Static export to `out/`                                                              |
| `npm start`                                   | Serve `out/` at http://localhost:4173                                                |
| `npm run lint` / `typecheck` / `format:check` | Quality checks                                                                       |
| `npm run test:e2e`                            | Playwright E2E (desktop + mobile) against `out/` — run `npm run build` first         |
| `npm run capture:works`                       | Re-screenshot the demo sites into `public/images/works/` (needs `npm start` running) |
| `node scripts/build-brand-assets.mjs`         | Regenerate logos, favicon, OG image                                                  |

## Where to edit content

| What                                                          | File                                                           |
| ------------------------------------------------------------- | -------------------------------------------------------------- |
| Brand name, URL, email, operator, social links, form endpoint | `src/config/site.ts` (+ env vars)                              |
| Navigation                                                    | `src/config/site.ts` (`nav`)                                   |
| Problems, services, strengths, **pricing**, process, FAQ      | `src/content/home.ts`                                          |
| Work samples (text, palette, decisions)                       | `src/content/works.ts`                                         |
| Demo sites                                                    | `src/app/demo/axis/page.tsx`, `src/app/demo/lumina/page.tsx`   |
| Privacy policy                                                | `src/app/(site)/privacy/page.tsx`                              |
| Design tokens                                                 | `src/app/globals.css` (`@theme`) — see `docs/DESIGN_SYSTEM.md` |

Unknown business facts are `null` in `site.ts`; the UI shows 「準備中」 instead of inventing data.

## Environment variables

Copy `.env.example` to `.env.local` for local work; set the same values in Cloudflare.

| Variable                    | Purpose                                                                                        |
| --------------------------- | ---------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Production origin for canonical URLs, sitemap, OG (default `https://convert-studio.pages.dev`) |
| `NEXT_PUBLIC_FORM_ENDPOINT` | HTTPS endpoint that accepts JSON POST (e.g. a Formspree form URL). Empty = form disabled       |

The form endpoint is public by nature (it is called from the browser). Never put API secrets in
`NEXT_PUBLIC_*` variables.

## Deploy to Cloudflare

The output is plain static files, so either product works.

### Workers (Static Assets) — current setup

`wrangler.jsonc` deploys `./out` as a static-assets-only Worker (no server code).

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Build variables: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FORM_ENDPOINT`

Without `wrangler.jsonc`, `wrangler deploy` auto-detects Next.js and tries to set up OpenNext (SSR),
which fails for a static export. Keep the file.

### Pages (alternative)

Framework preset **Next.js (Static HTML Export)**, build command `npm run build`, output `out`.
Pages ignores `wrangler.jsonc` unless it has `pages_build_output_dir`.

Free plan (Pages, checked 2026-12): 500 builds/month, 1 concurrent build, 20,000 files, 25 MiB per file.
`public/_headers` sets caching and basic security headers (supported by both Workers and Pages).
GitHub Pages is not used because its terms restrict commercial sites.

## Before launch

1. Set up a form service (e.g. Formspree), set `NEXT_PUBLIC_FORM_ENDPOINT`, and **send a real test
   inquiry** and confirm it arrives. Local tests only verify validation and the disabled state.
2. Fill `operator` and (optionally) `email` in `src/config/site.ts`.
3. Review the privacy policy draft (set 制定日; add analytics/form-service names if used).
4. Confirm the listed prices match your tax treatment (displayed as total amount payable).
5. Set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.
6. Re-confirm photo licenses listed in `docs/ASSETS.md`.

## License

All rights reserved. No open-source license is granted.
