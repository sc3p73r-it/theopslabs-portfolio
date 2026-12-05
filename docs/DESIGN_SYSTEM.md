# DESIGN_SYSTEM.md — TheOpsLabs Website

## 1. Purpose
Design system baseline for TheOpsLabs website (Phase 3). Source: brief + Phase 1-2 docs. No code/assets created in this phase.

## 2. Brand Direction
- **Personality:** professional engineering expertise, modern cloud technology, DevOps automation, infrastructure reliability, technical innovation, trustworthy managed service.
- **Voice:** clear, confident, practical, technical but business-readable. No hype, no fake proof.
- **Tagline:** "Engineering Reliable Infrastructure." Supporting: "Build. Automate. Operate. Scale."

## 3. Logo Usage (Mandatory)
- Use the official provided TheOpsLabs logo as-is. **No redesign, recolor, crop, distortion, or proportion changes.**
- **Status:** logo file not present in workspace (blocker). When provided, place at `public/images/theopslabs-logo.webp` (or preserve approved original format; convert only if lossless/faithful and approved).
- **Placement:** primary navbar (left), footer brand block; optional hero/about only when visually appropriate.
- **Clear space:** minimum = height of the logo mark/"T" area on all sides (confirm against actual asset).
- **Minimum size:** navbar >= 32px height on mobile, >= 40px desktop; never below legibility.
- **Backgrounds:** use on navy/dark or white backgrounds only as contrast allows; do not place on busy images without solid/blurred backing.
- **Icon-only:** only if an official icon-only asset is provided; do not fabricate.

## 4. Color Tokens
| Token | Hex | Usage |
|---|---|---|
| `navy-950` | `#101C2D` | Primary dark background, hero, footer, primary text on light |
| `blue-500` | `#1685E8` | Primary action/link, accents, icons |
| `purple-600` | `#6736DC` | Accent, gradient end, highlights |
| `cyan-400` | `#28C8E8` | Secondary accent, tech/data highlights (sparingly) |
| `white` | `#FFFFFF` | Light backgrounds, text on dark |
| `slate-50` | `#F8FAFC` | Light section background |
| `slate-100` | `#F1F5F9` | Card/border subtle bg |
| `slate-300` | `#CBD5E1` | Borders/dividers on light |
| `slate-600` | `#475569` | Secondary text on light |
| `slate-900` | `#0F172A` | Body text on light |

**Gradient (selective):** `linear(135deg, #1685E8 -> #6736DC)` for primary CTA/hero accent only. Avoid gradient text blocks and decorative overload.

**Contrast rule:** verify WCAG AA for text/UI. White on `#101C2D` passes; blue/purple used as fills require white text or sufficient size/contrast check.

## 5. Typography
- **Primary font (implementation choice):** modern geometric/grotesk sans (e.g. Plus Jakarta Sans / Inter / DM Sans) via `next/font`; final pick in Phase 4. Fallback: system-ui, -apple-system, sans-serif.
- **Monospace (optional accent):** `ui-monospace, SFMono-Regular, Menlo, monospace` for small tech labels only.
- **Scale (desktop / mobile):**
  - H1: 56/40px, 1.1, 700
  - H2: 40/32px, 1.15, 700
  - H3: 28/24px, 1.2, 600
  - H4: 22/20px, 1.3, 600
  - Body: 18/16px, 1.7, 400
  - Small/meta: 14px, 1.6, 400-500
  - Button/nav: 16/15px, 1.2, 600
- **Rules:** one H1 per page; strong hierarchy; max line length ~65-75ch for body.

## 6. Spacing & Layout
- **Base unit:** 4px. Scale: 4,8,12,16,24,32,48,64,80,96.
- **Container:** max 1200px (content), 1280px (wide), px 16/24/32 by breakpoint.
- **Grid:** 12-column desktop; 8 tablet; 4 mobile; gap 24px (32px large).
- **Section rhythm:** 80-96px vertical desktop, 56-64px mobile.
- **Breakpoints:** sm 640, md 768, lg 1024, xl 1280.

## 7. Radius, Border, Shadow
- Radius: `sm` 6px (inputs/badges), `md` 10px (cards), `lg` 16px (panels), `full` for pills.
- Borders: 1px `slate-200/300` on light; `rgba(255,255,255,0.12)` on dark.
- Shadows: subtle only (`0 1px 2px rgba(16,28,45,0.06)`, `0 8px 24px rgba(16,28,45,0.08)`); no heavy glows.

## 8. Iconography & Imagery
- **Icons:** Lucide line icons, 20-24px, 1.5-2px stroke, consistent color.
- **Imagery:** abstract cloud/infrastructure/network visuals, clean diagrams, subtle grid/dot patterns. No stock-photo-heavy hero.
- **Illustrations:** simple technical/geometric; avoid cartoonish style.
- **Tech logos:** use text labels or simple neutral icons; do not imply vendor partnership.

## 9. Motion
- Subtle, purposeful: 150-250ms ease-out for hover/focus/accordion/menu.
- Allowed: fade/translate-y (8-16px) on reveal, button hover lift, menu open.
- Avoid: autoplay carousels, parallax overload, infinite decorative animation.
- Respect `prefers-reduced-motion: reduce` (disable non-essential motion).

## 10. Accessibility Baselines
- WCAG AA target: text contrast >= 4.5:1 (normal), 3:1 large/UI.
- Visible focus ring (`2px` blue/cyan offset) on all interactive elements.
- Touch targets >= 44x44px.
- Semantic landmarks (`header`, `nav`, `main`, `footer`, `section`).
- Form labels/errors/hints programmatically associated.
- No color-only meaning.

## 11. Do / Don't
| Do | Don't |
|---|---|
| Use official logo as-provided | Redesign/recolor/distort logo |
| Use navy/white base with selective gradient | Overuse gradients/decorative effects |
| Show real scoped capabilities | Fake testimonials/certs/partners/stats |
| Clear CTAs and support limits | "Unlimited" / implied 24/7 / fake delivery |
| Subtle technical visuals | Generic SaaS/hosting-reseller clutter |
