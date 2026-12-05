# TECHNICAL_DESIGN.md — TheOpsLabs Website

## 1. Purpose
Technical design for implementing TheOpsLabs website per approved brief and Phase 1 requirements. No code is created in this phase.

## 2. Stack & Tooling
- **Next.js** (App Router, current stable at implementation time) — SSG/static-first.
- **TypeScript** strict (`"strict": true`), no implicit any.
- **Tailwind CSS** for styling; design tokens mapped in `tailwind.config` + CSS variables.
- **Lucide React** for icons.
- **ESLint** (`next/core-web-vitals`, TS rules).
- **Package manager:** npm (default assumption). Commands to be recorded in README after init:
  - `npm run dev` / `npm run build` / `npm run start` / `npm run lint` / `npm run typecheck` (add script).

## 3. App Structure (planned)
```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    not-found.tsx
    sitemap.ts
    robots.ts
    services/page.tsx
    services/[slug]/page.tsx        (optional/approved)
    solutions/page.tsx
    pricing/page.tsx
    about/page.tsx
    resources/page.tsx
    resources/[slug]/page.tsx
    contact/page.tsx
  components/
    layout/      (site-header, site-footer, section, container)
    navigation/  (main-nav, mobile-nav)
    sections/    (hero, services-overview, tech-stack, why-choose, process, cta-band)
    services/    (service-card, service-category, service-detail)
    pricing/     (pricing-card, pricing-comparison, pricing-faq)
    forms/       (contact-form)
    ui/          (button, badge, card, input, textarea, select, link-button)
  config/        (site.ts, seo.ts, navigation.ts)
  content/       (services.ts, solutions.ts, pricing.ts, resources.ts)
  lib/           (seo.ts, utils.ts, validators.ts, contact.ts)
  types/         (index.ts or domain files)
```

## 4. Routing & Page Composition
| Page | Main sections/components | Data source |
|---|---|---|
| Home | Hero, TechStack, ServicesOverview, WhyChoose, SolutionsPreview, Process, FeaturedResources, FinalCTA | config/content |
| Services | Page hero, 6 category sections/cards, CTA | `content/services` |
| Service detail | Hero, challenges, solutions, capabilities, technologies, benefits, CTA | `content/services` by slug |
| Solutions | Segment sections (Startup/SME/Software House/Agency), CTA | `content/solutions` |
| Pricing | Package cards, comparison, inclusions/exclusions, FAQ, quote CTA | `content/pricing` |
| About | Intro, mission/vision/values, principles, expertise, why, CTA | `config/site` + content |
| Resources | Listing, category filter, cards | `content/resources` |
| Resource detail | Article body/meta, related articles, CTA | `content/resources` by slug |
| Contact | Contact info/channels, form, expectation note | `config/site` + form config |

## 5. Type Model (planned)
```ts
type ServiceCategory = 'infrastructure' | 'cloud' | 'devops-cicd' | 'kubernetes-gitops' | 'monitoring' | 'ai-automation';
type Service = { slug; name; category; summary; description; challenges[]; solutions[]; capabilities[]; technologies[]; benefits[]; };
type SolutionSegment = { slug: 'startups'|'smes'|'software-houses'|'agencies'; title; challenges[]; solutions[]; recommendedServices[]; };
type PricingPlan = { slug; name; priceUsdMonthly; target; inclusions[]; supportHours; cta; };
type ResourcePost = { slug; title; excerpt; category; publishedAt; readingTime; body; related[]; draft?: boolean; };
type ContactSubmission = { name; email; company?; serviceInterest; message; };
```
(Exact fields finalized during implementation; keep minimal and typed.)

## 6. Config / Content Rules
- All business-editable text/data in `src/config` or `src/content` (not scattered in JSX).
- Contact/social values read from config; render only configured channels (no fake placeholders shown as real).
- Pricing rules (indicative, no unlimited/24/7, third-party costs separate) stored as data + rendered visibly.
- MMK quotation: configurable note/rate presentation; no live FX API unless approved.

## 7. UI / Design System Baseline (Phase 3 detail)
- Tokens: Navy `#101C2D`, Blue `#1685E8`, Purple `#6736DC`, Cyan `#28C8E8`, White `#FFFFFF`.
- Typography: strong modern sans (selected in Phase 3/4; system-safe fallback).
- Layout: max-width container, consistent section spacing, card/grid patterns.
- Motion: subtle CSS transitions only; respect `prefers-reduced-motion`.
- Dark hero / light content sections; gradient accents used sparingly.

## 8. Contact Form Design
- Fields: name (required), email (required, valid), company (optional), service of interest (required/select), message (required, min length).
- Client-side validation with inline accessible errors and focus management.
- Submit states: idle / submitting / success (only when real integration confirms) / error / not-configured.
- **Default MVP behavior:** if no backend configured, show clear message: "Online submission is not configured yet. Please contact us via [configured channel]." No fake delivery.
- Server endpoint/integration only when approved (see INTEGRATION_PLAN).

## 9. SEO / Metadata Design
- `metadata` / `generateMetadata` per route.
- Required: title, description, canonical, OG, Twitter card, robots.
- `sitemap.ts` and `robots.ts` use configured site URL.
- JSON-LD: Organization (site-wide), Service/FAQ/Breadcrumb where factual.
- Semantic H1/H2 structure; internal links to services/pricing/contact.

## 10. Error, Loading, Empty States
- `not-found.tsx` for unknown routes.
- Friendly error boundary/page for unexpected errors (Phase 4+).
- Resources: empty-state message when category has no posts.
- Contact: field errors + submission status region (`aria-live="polite"`).

## 11. Security Controls
- No hardcoded secrets; `.env.example` lists optional vars.
- Input validation (client; server-side when endpoint exists).
- External links: `rel="noopener noreferrer"` when `target="_blank"`.
- No `dangerouslySetInnerHTML` unless sanitized and justified.
- Dependency review before adding packages.
- Security headers in Next config/hosting (Phase 8 hardening).

## 12. Performance Controls
- Use `next/image` with dimensions/sizes; modern formats (webp/avif where supported).
- No large client libraries; keep JS minimal.
- Font loading via `next/font`.
- Static rendering for content pages.
- Verify with production build and Lighthouse-style manual review (when code exists).

## 13. Testing / Verification Plan (when implemented)
| Check | Command / Method |
|---|---|
| Lint | `npm run lint` |
| Typecheck | `npx tsc --noEmit` (or `npm run typecheck`) |
| Build | `npm run build` |
| Responsive | Manual browser/device-width checks |
| Accessibility | Keyboard pass + landmark/label/contrast review |
| SEO | Metadata/sitemap/robots/canonical/manual audit |
| Links/forms | Manual navigation and form validation checks |

## 14. Open Technical Decisions (confirm before Phase 4)
- Package manager: npm default (confirm).
- Service detail route: implement `/services/[slug]` in Phase 6? (recommended yes).
- Resource content format: typed TS objects MVP; MDX later if needed.
- Contact backend: none initially (safe default) vs approved provider.
- Hosting target: Cloudflare Pages/Vercel/other.
