# ACCEPTANCE_CRITERIA.md — TheOpsLabs Website

## Phase 1 (Discovery & Business Requirements) — Acceptance Criteria
| ID | Criteria | Verification |
|---|---|---|
| AC-P1-01 | `docs/PROJECT_REQUIREMENTS.md` exists and defines goals, personas, in/out scope, functional/non-functional requirements, constraints, assumptions. | File exists; content review against brief. |
| AC-P1-02 | `docs/BUSINESS_REQUIREMENTS.md` exists and captures brand, mission/vision/values, audience, 6 service categories, pricing rules, conversion/integrity rules. | File exists; content review. |
| AC-P1-03 | `docs/USER_STORIES.md` exists with persona-based stories covering discovery, services, pricing, contact, resources, accessibility, maintainability. | File exists; story coverage review. |
| AC-P1-04 | `docs/ACCEPTANCE_CRITERIA.md` exists with testable criteria for Phase 1 and future MVP pages/features. | File exists; criteria are specific and verifiable. |
| AC-P1-05 | Docs distinguish confirmed brief facts vs assumptions/open questions; no invented company facts. | Manual review. |
| AC-P1-06 | No files outside approved Phase 1 scope changed; no code/git/deploy actions. | `ls`/git status (if repo exists); session record. |

## MVP Product Acceptance Criteria (for later phases)

### Global / Navigation / Layout
| ID | Criteria |
|---|---|
| AC-G-01 | Header shows official logo (as-provided), required nav links, and Get Started CTA on desktop. |
| AC-G-02 | Mobile nav is keyboard-accessible, togglable, and exposes same primary destinations. |
| AC-G-03 | Footer includes company intro, services links, useful links, contact info placeholders/config, social links, copyright. |
| AC-G-04 | Layout is responsive at common breakpoints (mobile/tablet/desktop) with no unintended horizontal scroll. |

### Homepage
| ID | Criteria |
|---|---|
| AC-H-01 | Hero contains approved headline/description and CTAs ("Talk to an Engineer", "Explore Our Services"). |
| AC-H-02 | Technology stack section lists named technologies without implying vendor partnerships. |
| AC-H-03 | Services overview shows all 6 categories with links/paths to detail content. |
| AC-H-04 | Why Choose, Solutions, Process (`Discover → Design → Implement → Automate → Manage`), Featured Resources, and final CTA sections are present. |

### Services
| ID | Criteria |
|---|---|
| AC-S-01 | Services organized into 6 required categories with required items. |
| AC-S-02 | Each service has overview, description, challenges, solutions, capabilities, technologies, benefits, CTA. |
| AC-S-03 | No service copy implies official vendor partnership/certification. |

### Solutions
| ID | Criteria |
|---|---|
| AC-SO-01 | Dedicated sections/content for Startups, SMEs, Software Houses, Development Agencies. |
| AC-SO-02 | Each segment states relevant challenges and mapped TheOpsLabs solutions. |

### Pricing
| ID | Criteria |
|---|---|
| AC-P-01 | Three packages shown: Starter $49/mo, Standard $99/mo, Advanced $199/mo with specified inclusions/targets. |
| AC-P-02 | Pricing states indicative starting prices; includes comparison, inclusions/exclusions, FAQ, Request a Quote CTA. |
| AC-P-03 | Copy includes: third-party cloud costs separate; additional support charged separately; no unlimited support; no 24/7 unless explicitly contracted; custom enterprise quotes. |
| AC-P-04 | MMK quotation path is available via configurable presentation; no unverified market-average claim. |

### About
| ID | Criteria |
|---|---|
| AC-A-01 | About includes intro, mission, vision, values, engineering principles, technical expertise, why TheOpsLabs exists. |
| AC-A-02 | No invented company history, employees, certifications, partnerships, or achievements. |

### Resources
| ID | Criteria |
|---|---|
| AC-R-01 | Resources hub supports listing, detail pages, category filtering, related articles, SEO metadata. |
| AC-R-02 | Categories include DevOps, AWS Cloud, Linux Administration, Kubernetes, Terraform, CI/CD, GitOps, Monitoring, AI Automation. |
| AC-R-03 | Sample/editorial content is clearly distinguished from verified company case studies (none invented). |

### Contact
| ID | Criteria |
|---|---|
| AC-C-01 | Form fields: Name, Email, Company, Service of interest, Message; required/format validation works client-side. |
| AC-C-02 | Contact channels/socials render from config; placeholders used only when real values unavailable; no invented details. |
| AC-C-03 | Submission UI does not claim delivery without an actually configured backend/integration. |
| AC-C-04 | Clear integration point/documentation exists for future email/backend hookup. |

### SEO / Accessibility / Performance / Security
| ID | Criteria |
|---|---|
| AC-Q-01 | Each page has unique title/description/canonical/OG/Twitter metadata. |
| AC-Q-02 | `sitemap.xml` and `robots.txt` are generated/present; URLs are clean and indexable. |
| AC-Q-03 | Semantic headings/landmarks used; images optimized with alt text; no keyword stuffing. |
| AC-Q-04 | Keyboard navigation, focus visible, form labels/errors accessible, contrast acceptable. |
| AC-Q-05 | No secrets/API keys committed; `.env.example` provided for any env vars; external input validated. |
| AC-Q-06 | `npm run lint`, `npx tsc --noEmit`, and production build pass when code exists (actual results reported). |

## Evidence Required Per Phase
- Plan approved before implementation.
- Files changed listed.
- Verification commands run with actual outputs.
- `PROJECT_PROGRESS.md` updated.
- Completion report with known issues/next action.
