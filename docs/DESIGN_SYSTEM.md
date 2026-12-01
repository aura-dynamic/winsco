# WINSCO Design System

Design tokens, component patterns, and editorial guidelines for the **WINSCO — Worthy Inspection Company** corporate website (`https://www.winsco.ly/`).

---

## 1. Brand Palette & Contrast Tokens

| Token | CSS Variable | Hex | Role & WCAG Notes |
|---|---|---|---|
| Primary Blue | `--blue` | `#168CC5` | Brand accent, top borders, dark-mode accents |
| Deep Blue | `--blue-deep` | `#1E6A94` | Links, eyebrows, standard codes, light-bg numeric labels (`5.47:1` on `--tint`, `5.92:1` on `--white` — adjusted from `#2479A8` for WCAG 2.2 AA) |
| Dark Blue | `--blue-dark` | `#0E2A3D` | CTA band background gradient start |
| Brand Red | `--red` | `#D90C20` | Primary actions, eyebrow rule, pull-quote accent, error states (used sparingly) |
| Graphite | `--graphite` | `#424242` | Default body copy |
| Ink | `--ink` | `#171C22` | Headings, dark sections, footer background, active controls |
| Light Tint | `--tint` | `#F4F6F8` | Alternating tinted section background, page hero |
| Line | `--line` | `#E3E8EC` | Hairline borders on light backgrounds |
| Line Dark | `--line-dark` | `#2A323B` | Hairline borders on dark backgrounds |
| Muted Text | `--muted` | `#57636F` | Secondary descriptions, ledes, breadcrumbs (`5.67:1` on `--tint`, `6.14:1` on `--white` — adjusted from `#687582` for WCAG 2.2 AA) |
| Muted Light | `--muted-light` | `#9FB0BC` | Secondary text on dark backgrounds |
| White | `--white` | `#FFFFFF` | Primary page background |

---

## 2. Typography

- **English (`lang="en"`, `dir="ltr"`)**: `Inter`, `-apple-system`, `"Segoe UI"`, `sans-serif` (self-hosted subsetted variable `WOFF2` `400–800`).
- **Arabic (`lang="ar"`, `dir="rtl"`)**: `"IBM Plex Sans Arabic"`, `"Inter"`, `sans-serif` (self-hosted subsetted `WOFF2` weights `400`, `600`, `700`).
- **Type Scale**:
  - `h1`: `clamp(2.5rem, 5.4vw, 4.25rem)`, weight `700`, line-height `1.15`, letter-spacing `-0.02em`
  - `h2`: `clamp(1.85rem, 3.4vw, 2.75rem)`, weight `700`, line-height `1.15`, letter-spacing `-0.015em`
  - `h3`: `1.25rem`, weight `700`
  - Body: `16px / 1.65` (`p { max-width: 68ch; }`)
  - `.eyebrow`: `0.75rem`, weight `600`, uppercase, `letter-spacing: 0.18em` with `26px × 2px` red leading rule
  - `.lede`: `1.125rem`, color `--muted`

---

## 3. Spacing, Layout & Breakpoints

- **Container**: `max-width: 1200px`, `padding-inline: 1.5rem` (`--space-3`)
- **Border Radius**: `2px` (`--radius`)
- **Transition**: `180ms cubic-bezier(.4, 0, .2, 1)` (`--transition`)
- **Spacing Scale**:
  - `--space-1`: `0.5rem`
  - `--space-2`: `1rem`
  - `--space-3`: `1.5rem`
  - `--space-4`: `2rem`
  - `--space-5`: `3rem`
  - `--space-6`: `4.5rem`
  - `--space-7`: `7rem`
- **Breakpoints**:
  - Tablet (`$bp-tablet`): `1024px`
  - Mobile (`$bp-mobile`): `768px` (collapses `--space-7` → `4.5rem`, `--space-6` → `3rem`, activates `.nav-toggle`)
  - Small Mobile (`$bp-sm`): `560px`

---

## 4. Buttons & Section Patterns

- **Button Variants**:
  - `.btn--primary`: Primary blue (`--blue`) background with white text
  - `.btn--accent`: Brand red (`--red`, used sparingly for primary CTAs)
  - `.btn--ghost`: Transparent with translucent white border on dark backgrounds
  - `.btn--ghost-dark`: Outlined for light backgrounds
- **Section Patterns**:
  - `.section` / `.section--tint` (`#F4F6F8`) / `.section--dark` (`#171C22`)
  - `.split` (editorial 2-column grid `1.05fr 1fr`)
  - `.svc-row` / `.svc-detail` (numbered service index & technical catalogue)
  - `.cred` (spec-sheet credential rows `01–06`)
  - `.region` (4-column international experience grid)
  - `.std-row` (technical standards specification table)
  - `.cta-band` (dark blue gradient band with `6px` red leading edge)

---

## 5. RTL & Design Rules

1. White is the primary background; blue carries identity; red is reserved for primary actions and small accents.
2. Editorial layouts with hairline separators — avoid card-heavy grids, large border radii, drop shadows, arbitrary gradients (except photo overlays and CTA band), or decorative blobs.
3. **No invented facts**: no fabricated statistics, clients, certifications, ratings, or branch offices. Standards appear only alongside their stated operational context.
4. **Arabic RTL**: uses `dir="rtl"`, `"IBM Plex Sans Arabic"`, and `letter-spacing: 0` (applied globally via `html[dir="rtl"]` in SCSS).
5. **Imagery**: authentic industrial photography via AVIF/WebP `<picture>`, descriptive alt text required, zero external image hosts.
6. **SCSS Source of Truth**: managed modularly under `src/styles/` (`abstracts/`, `base/`, `themes/`, `index.scss`) using Sass `@use` modules.
