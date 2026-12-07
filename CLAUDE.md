@AGENTS.md

# CONVERT STUDIO — working rules

- Static export only (`output: "export"`). No server features, no `cacheComponents`.
- Read `docs/DESIGN_SYSTEM.md` before UI work. Brand device = blue square period; spend boldness only in the hero.
- Content lives in `src/content/*` and `src/config/site.ts`; don't hardcode copy in components.
- Never invent business facts, testimonials, stats, addresses, or client logos. Unknown → `null` + 「準備中」.
- Work samples must always be labeled as 架空店舗の制作サンプル.
- Verify with: `npm run lint && npm run typecheck && npm run build && npm run test:e2e`.
- Progress log: `docs/PROGRESS.md`.
