# CONVERT STUDIO

Official website of CONVERT STUDIO, a Web design & LP production studio.
「見られるサイトから、選ばれるサイトへ。」

Static-first Next.js (App Router) site, exported to plain HTML in `out/` and intended for
Cloudflare Pages.

## Status

**Pre-launch.** The form uses the configured Formspree endpoint, with email as a fallback.
Verify receipt before promoting a build. See [Before launch](#before-launch).

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · Tailwind CSS 4 ·
Lucide React · ESLint · Prettier · Playwright · GitHub Actions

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

## Environment variables

Copy `.env.example` to `.env.local` for local work; set the same values in Cloudflare.

| Variable                    | Purpose                                                                                        |
| --------------------------- | ---------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Production origin for canonical URLs, sitemap, OG (default `https://convert-studio.pages.dev`) |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional public Formspree URL override. Explicitly empty = email-only build                    |

The form endpoint is public by nature (it is called from the browser). Never put API secrets in
`NEXT_PUBLIC_*` variables.

## Deploy to Cloudflare

The output is plain static files, so either product works.

### Workers (Static Assets) — current setup

`wrangler.jsonc` deploys `./out` as a static-assets-only Worker (no server code).

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Preview command for non-production branches: `npx wrangler preview`
- Build variables: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_FORM_ENDPOINT`

Keep the empty `previews` block for static-only preview builds. Set `NEXT_PUBLIC_*` values in
Workers Builds for the appropriate build environment so Next.js can inline them at build time.

Without `wrangler.jsonc`, `wrangler deploy` auto-detects Next.js and tries to set up OpenNext (SSR),
which fails for a static export. Keep the file.

### Pages (alternative)

Framework preset **Next.js (Static HTML Export)**, build command `npm run build`, output `out`.
Pages ignores `wrangler.jsonc` unless it has `pages_build_output_dir`.

Free plan (Pages, checked 2026-12): 500 builds/month, 1 concurrent build, 20,000 files, 25 MiB per file.
`public/_headers` sets caching and basic security headers (supported by both Workers and Pages).
GitHub Pages is not used because its terms restrict commercial sites.

## Before launch

1. Send one test inquiry from the release environment. Confirm it appears in Formspree,
   arrives in the operator's inbox, and uses the visitor's email as Reply-To. E2E intercepts
   requests to exercise validation, success, retry and timeout without sending live mail.
2. Verify the Formspree notification recipient, spam controls and retention settings.
3. Review that the privacy policy and listed contact details match actual operation.
4. Confirm the listed prices match your tax treatment (displayed as total amount payable).
5. Set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.
6. Re-confirm photo licenses listed in `docs/ASSETS.md`.

## License

All rights reserved. No open-source license is granted.
