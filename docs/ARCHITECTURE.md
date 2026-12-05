# ARCHITECTURE.md — TheOpsLabs Website

## 1. Purpose
Defines the application architecture for TheOpsLabs' public marketing website. Source of truth: project brief + Phase 1 docs. Status: planning baseline (no code implemented yet).

## 2. Architectural Goals
- Professional, credible, fast, accessible, SEO-friendly MSP website.
- Simple static-first architecture; no unnecessary backend.
- Centralized content/config for maintainability.
- Secure defaults; no secrets; no fake integrations/claims.
- Easy phase-by-phase implementation and verification.

## 3. Stack (Confirmed / Default)
| Layer | Decision | Notes |
|---|---|---|
| Framework | Next.js (App Router), current stable | SSG/static-first for marketing pages |
| Language | TypeScript (strict) | No unnecessary `any` |
| Styling | Tailwind CSS | Design tokens via CSS variables/Tailwind config |
| Icons | Lucide Icons | Lightweight, consistent |
| Package manager | npm (default) | Document actual choice in README when initialized |
| Linting | ESLint | Next.js + TS rules |
| Hosting (options) | Cloudflare Pages / suitable Next.js host; Vercel optional | Requires explicit deployment approval |
| CI/CD | GitHub Actions (planned) | Only after repo/hosting decisions approved |

## 4. Rendering & Data Strategy
- **Server Components by default.** Client Components only for interactivity (mobile nav toggle, resource filters, contact form state/validation UI).
- **Static generation** for all marketing/content routes unless an approved dynamic integration requires otherwise.
- **No database/CMS in MVP.** Content lives in typed local config/content modules.
- **No backend required for MVP UI.** Contact submission uses an adapter boundary; default mode is "not configured" (no fake delivery).

## 5. Routing / Page Architecture
| Route | Purpose | Rendering |
|---|---|---|
| `/` | Homepage (hero, services overview, tech stack, why, solutions, process, resources, CTA) | Static |
| `/services` | Service catalog (6 categories) | Static |
| `/services/[slug]` | Service detail (optional; create when SEO/UX justified) | Static (`generateStaticParams`) |
| `/solutions` | Startup/SME/Software House/Agency solutions | Static |
| `/pricing` | Packages, comparison, inclusions/exclusions, FAQ, quote CTA | Static |
| `/about` | Mission/vision/values/principles/expertise/why | Static |
| `/resources` | Resource listing + category filter | Static shell; small client filter if needed |
| `/resources/[slug]` | Article detail, related articles, metadata | Static (`generateStaticParams`) |
| `/contact` | Contact form + configured channels | Static shell + client form |
| `/sitemap.xml` | SEO sitemap | Generated |
| `/robots.txt` | Crawl rules | Generated |
| `/_not-found` | 404 | Static |

*Service detail pages are recommended for the 6 primary categories; final slug set decided in Phase 3/4 plan.*

## 6. Component Architecture
```text
App Router pages (composition only)
  -> Layout components (Header/Footer/Container/Section)
    -> Section components (Hero, ServicesOverview, PricingTable, etc.)
      -> Domain components (ServiceCard, PricingCard, ArticleCard, ContactForm)
        -> UI primitives (Button, Card, Badge, Input, Textarea, Select, Accordion)
```
Rules:
- Pages compose sections; sections consume typed config/content.
- No hardcoded business data in reusable UI primitives.
- Client boundary pushed to smallest interactive leaf.

## 7. Content / Configuration Model
| Area | Location (planned) | Responsibility |
|---|---|---|
| Site metadata/nav/social | `src/config/site.ts` | Brand name, tagline, nav, footer links, social/contact placeholders |
| SEO defaults | `src/config/seo.ts` | Default title/description/OG/canonical base |
| Services | `src/content/services.ts` | 6 categories + service entries (challenges/solutions/capabilities/tech/benefits) |
| Solutions | `src/content/solutions.ts` | Startup/SME/Software House/Agency segments |
| Pricing | `src/content/pricing.ts` | 3 packages, limits, exclusions, FAQ, MMK note/config |
| Resources | `src/content/resources.ts` (or MDX later) | Editorial articles, categories, metadata |
| Types | `src/types/*.ts` | Shared interfaces |
| Utilities | `src/lib/*.ts` | SEO helpers, formatting, validators, constants |

## 8. Integration Boundaries
- **Contact form:** UI -> client validation -> submit adapter interface.
  - Default adapter: `not-configured` (returns safe UI message; no network claim).
  - Future adapters (approved only): mailto fallback, Formspree/Resend/Cloudflare Worker/API route.
- **Analytics:** none by default. Only add after explicit approval and privacy note update.
- **CMS:** none in MVP. MDX/local TS content first.

## 9. Security Architecture
- No secrets/keys committed; `.env.example` only.
- Env vars read server-side where possible; public vars prefixed `NEXT_PUBLIC_` only when required.
- Validate/sanitize contact input (client + server when backend exists).
- No infrastructure internals, credentials, or sensitive topology exposed in UI/content.
- Security headers via hosting/Next config when implemented (CSP, X-Content-Type-Options, Referrer-Policy, etc.) — evaluated in Phase 4/8.
- Minimal dependencies; lockfile committed when project initialized.

## 10. SEO Architecture
- Next.js Metadata API per route.
- Canonical URLs from configured site URL (placeholder until domain confirmed).
- Open Graph/Twitter metadata, sitemap.xml, robots.txt.
- Semantic heading hierarchy (single H1 per page).
- JSON-LD for Organization/Service/FAQ where appropriate and factual.
- Internal linking: nav, footer, service/solution/pricing CTAs, related resources.

## 11. Performance & Accessibility
- `next/image` for optimized responsive images; logo as provided asset.
- Minimal client JS; avoid heavy animation libraries.
- Tailwind utility-driven styling; no runtime CSS-in-JS requirement.
- Accessible landmarks, labels, focus states, keyboard nav, contrast-safe palette.
- Error/not-found pages with clear recovery links.

## 12. Observability / Operations (MVP)
- Build/lint/typecheck as quality gates.
- Optional analytics/error monitoring only with explicit approval.
- Deployment/rollback documented before any production release.

## 13. Key Decisions / Assumptions
| ID | Decision | Status |
|---|---|---|
| AD-01 | Static-first Next.js App Router | Confirmed (brief) |
| AD-02 | No backend/CMS in MVP | Default; change only with approval |
| AD-03 | Contact delivery not claimed without real integration | Confirmed (brief) |
| AD-04 | npm package manager | Assumed default; confirm |
| AD-05 | Domain/canonical URL | Open |
| AD-06 | Hosting platform | Open (Cloudflare/Vercel/other) |
| AD-07 | Service detail slugs (6 vs more) | To decide Phase 3/4 |

## 14. Phase 4 Implementation Readiness Checklist
- [ ] Approve architecture + structure.
- [ ] Confirm package manager and hosting target.
- [ ] Provide logo asset path.
- [ ] Initialize Next.js project (approved phase only).
- [ ] Add `.env.example`, lint/typecheck scripts, baseline layout/components.
