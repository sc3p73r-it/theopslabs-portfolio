# PROJECT_STRUCTURE.md — TheOpsLabs Website

## 1. Purpose
Canonical project structure and file-placement rules for phased implementation.

## 2. Current State (actual)
```text
/home/sc3pt3r/theopslabs-portfolio/
├── AGENTS.md
├── PROJECT_PROGRESS.md
└── docs/
    ├── ACCEPTANCE_CRITERIA.md
    ├── ARCHITECTURE.md
    ├── BUSINESS_REQUIREMENTS.md
    ├── INTEGRATION_PLAN.md            (this phase)
    ├── PROJECT_REQUIREMENTS.md
    ├── PROJECT_STRUCTURE.md           (this file)
    ├── TECHNICAL_DESIGN.md
    └── USER_STORIES.md
```
No application code, no package manifest, no git repo, no logo asset yet.

## 3. Target Structure (incremental, approved phases only)
```text
theopslabs-portfolio/
├── AGENTS.md
├── README.md
├── PROJECT_PROGRESS.md
├── package.json
├── package-lock.json
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── tailwind.config.ts                 (if needed by chosen Tailwind setup)
├── eslint.config.mjs
├── .gitignore
├── .env.example
├── docs/
│   ├── PROJECT_REQUIREMENTS.md
│   ├── BUSINESS_REQUIREMENTS.md
│   ├── USER_STORIES.md
│   ├── ACCEPTANCE_CRITERIA.md
│   ├── ARCHITECTURE.md
│   ├── TECHNICAL_DESIGN.md
│   ├── PROJECT_STRUCTURE.md
│   ├── INTEGRATION_PLAN.md
│   ├── DESIGN_SYSTEM.md               (Phase 3)
│   ├── SITEMAP.md                     (Phase 3)
│   ├── UI_UX_SPECIFICATION.md         (Phase 3)
│   ├── COMPONENT_SPECIFICATION.md     (Phase 3)
│   ├── DEVELOPMENT_GUIDE.md           (Phase 4+)
│   ├── AI_AGENT_WORKFLOW.md           (optional, if useful)
│   ├── QA_REPORT.md                   (Phase 9)
│   ├── TEST_RESULTS.md                (Phase 9)
│   ├── KNOWN_ISSUES.md                (Phase 9)
│   ├── DEPLOYMENT_GUIDE.md            (Phase 10)
│   ├── PRODUCTION_CHECKLIST.md        (Phase 10)
│   └── HANDOVER.md                    (Phase 10)
├── public/
│   ├── images/
│   │   └── theopslabs-logo.webp       (official asset; only when provided)
│   ├── favicon.ico / icon files
│   └── og/                            (optional)
└── src/
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── globals.css
    │   ├── not-found.tsx
    │   ├── sitemap.ts
    │   ├── robots.ts
    │   ├── about/page.tsx
    │   ├── contact/page.tsx
    │   ├── pricing/page.tsx
    │   ├── services/page.tsx
    │   ├── services/[slug]/page.tsx
    │   ├── solutions/page.tsx
    │   ├── resources/page.tsx
    │   └── resources/[slug]/page.tsx
    ├── components/
    │   ├── layout/
    │   ├── navigation/
    │   ├── sections/
    │   ├── services/
    │   ├── pricing/
    │   ├── forms/
    │   └── ui/
    ├── config/
    │   ├── site.ts
    │   ├── seo.ts
    │   └── navigation.ts
    ├── content/
    │   ├── services.ts
    │   ├── solutions.ts
    │   ├── pricing.ts
    │   └── resources.ts
    ├── lib/
    │   ├── seo.ts
    │   ├── utils.ts
    │   ├── validators.ts
    │   └── contact.ts
    ├── types/
    │   └── index.ts
    └── styles/                        (only if needed beyond globals.css)
```

## 4. Placement Rules
- **Routes:** `src/app/**/page.tsx` only; keep pages thin (composition).
- **Reusable UI:** `src/components/ui` (no business copy).
- **Page sections:** `src/components/sections` / domain folders.
- **Business/content data:** `src/content/*` and `src/config/*`.
- **Types:** `src/types/*`; shared domain types exported centrally.
- **Utilities:** pure functions in `src/lib/*`.
- **Static assets:** `public/images/*`; optimized before commit when practical.
- **Docs:** `docs/*` only for real project docs (no empty placeholders).

## 5. Naming Conventions
- Files: kebab-case for components/utilities (`site-header.tsx`, `pricing-card.tsx`).
- React components: PascalCase exports.
- Types/interfaces: PascalCase.
- Constants/data: camelCase exports, `UPPER_SNAKE_CASE` only for true constants.
- Route slugs: lowercase kebab-case.

## 6. Boundaries / Constraints
- No new top-level folders without justification.
- No backend code unless an approved integration requires it.
- No secrets; `.env.example` documents allowed env vars.
- Do not create placeholder docs/files "for completeness."
