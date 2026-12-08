# CONVERT STUDIO — Design System

## Art direction

**"The conversion point."** Premium digital studio × Swiss editorial.
A page is a path that ends in one decision. The brand device is the
**period** — a blue square that marks where a visitor's path ends in an
inquiry. It appears in the wordmark, at the end of the hero headline,
after every Latin section name, and nowhere else. One bold element
(oversized Japanese headline ending in the blue period) and everything
around it stays disciplined.

### Review against the brief (what was revised)

| First idea                                      | Why it was generic                                  | Revision                                                                                                |
| ----------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Dark hero with glowing gradient + product cards | SaaS landing default; brief bans glow and gradients | Light hero, type-led, real demo screenshots layered by overlap only                                     |
| Uppercase tracked eyebrows over every heading   | Template chrome                                     | Latin section name in the left index column, sentence case, ending in the brand period                  |
| Problems / services / strengths as card grids   | "Everything is a card"                              | Problems = typographic list; services = two-column definition list on dark; strengths = spec sheet rows |
| 01/02/03 numbering on every list                | Numbering without sequence                          | Numbers used only for the six-step process (a real sequence)                                            |
| `→` appended to every CTA                       | Template chrome                                     | Buttons carry an action verb; arrow icon only on the primary CTA and work links                         |

## Color

| Token          | Hex       | Use                                              |
| -------------- | --------- | ------------------------------------------------ |
| `ink`          | `#101722` | Text, primary buttons                            |
| `paper`        | `#F8FAFC` | Page background                                  |
| `night`        | `#0B1018` | Dark sections, footer                            |
| `signal`       | `#2563EB` | Brand period, primary CTA, focus ring (on light) |
| `signal-light` | `#60A5FA` | Accent text and focus ring on dark               |
| `slate`        | `#64748B` | Secondary text (light bg only)                   |
| `rule`         | `#E2E8F0` | Hairlines                                        |
| `white`        | `#FFFFFF` | Raised surfaces                                  |

On dark backgrounds secondary text is `#94A3B8` (contrast ≥ 7:1 on `night`).
`signal` is never used for body text on `night` (3.6:1); `signal-light` is.

## Type

- **Space Grotesk** (variable) — Latin display: wordmark-adjacent text, section index names, prices, step numbers.
- **Platform Japanese sans-serif** — Hiragino Sans, Yu Gothic or Meiryo according to the device.

Scale (rem, ~1.25 ratio, fluid on display sizes):
`12 · 14 · 16 · 18 · 22 · 28 · 36 · clamp(40–64) · clamp(44–112 hero)`.
Japanese headings: weight 700, `letter-spacing: -0.02em` at display sizes, `line-height: 1.25`.
Body: 16px / 1.9, `letter-spacing: 0.02em`, measure ≤ 38em (≈ 38 Japanese chars).
Line breaks in headlines are set by hand (`<br>` / `wbr`) and `word-break: keep-all`
with `overflow-wrap: anywhere` as safety.

## Layout

12-column grid, max width 1360px, gutters 24px (mobile 20px margin).
Left-aligned throughout. Sections use an **index column** (cols 1–3) holding the
Latin section name and a **content column** (cols 4–12).

```
| Services.   | 提供サービス (h2)                         |
|             | lead paragraph                           |
|             | -------------------------------------    |
|             | LP制作            | 企業・店舗サイト        |
```

Hero (desktop): headline spans cols 1–8, mockup stack bleeds off the right edge.
Hero (mobile): headline full width at 44px, CTAs stacked full width, mockups below cropped.

## Shape & depth

Radius: 4px panels/images, 6px buttons/inputs. No pill shapes except tiny status markers.
Depth only by overlap and one shadow: `0 30px 60px -30px rgb(11 16 24 / .45)`.

## Motion

One orchestrated moment: hero headline lines rise from a mask (staggered), then the
mockups reveal with a clip-path wipe. Everything else is user-triggered: CTA arrow
nudge on hover, work image scale on hover, FAQ expand, mobile menu fade.
CSS handles these effects with a `prefers-reduced-motion` guard.

## Components

`Logo`, `Header` (sticky 64px, mobile sheet menu), `MobileCtaBar`, `Footer`,
`ButtonLink`, `SectionIndex`, `Hero`, `Problems`, `Services`, `WorksShowcase`,
`Strengths`, `Pricing`, `Process`, `Faq`, `FinalCta`, `ContactForm`, `WorkDetail`.
