# PROJECT_REQUIREMENTS.md — TheOpsLabs Website

## 1. Project Summary
- **Project:** TheOpsLabs official business website
- **Type:** Professional DevOps & Cloud Managed Services provider (MSP) marketing/information site
- **Primary goal:** Establish TheOpsLabs as a trusted Myanmar-based DevOps/Cloud MSP and generate qualified inquiries.
- **Source:** User-provided "TheOpsLabs – Official Website Development" brief (confirmed).

## 2. Business Objectives
- Present clear service offerings and business value for Myanmar SMEs, startups, software companies, and web development agencies.
- Convert visitors into contacts/quote requests ("Talk to an Engineer", "Request a Quote", "Get Started").
- Demonstrate engineering credibility through clear process, technologies, and practical content.
- Support future growth (resources/blog, Burmese localization, approved integrations) without major rework.

## 3. Target Users / Personas
| Persona | Primary needs | Primary CTA |
|---|---|---|
| Startup founder/CTO | Fast, reliable deployment/infra without full-time DevOps hire | Talk to an Engineer / Starter plan |
| SME owner/manager | Stable, secure, maintained servers/cloud; clear support scope | Request a Quote / Standard plan |
| Software house/dev team lead | CI/CD, Kubernetes/GitOps, automation, scaling support | Explore Services / Advanced plan |
| Web development agency | Reliable hosting/deployment operations for client projects | Request a Quote / Contact |
| Site maintainer (internal) | Easy content/config updates, safe deployments | N/A (internal) |

## 4. Scope
### In Scope (MVP website)
- Public pages: Home (`/`), Services (`/services`), Solutions (`/solutions`), Pricing (`/pricing`), About (`/about`), Resources (`/resources`), Contact (`/contact`).
- Service detail presentation/pages where useful for SEO/UX.
- Reusable component architecture, centralized business/content config.
- Responsive, accessible, SEO-optimized frontend.
- Contact form UI with frontend validation and clear backend/email integration point (no fake delivery).
- Technical resources hub with sample/editorial content (clearly not fake case studies).
- Documentation, QA evidence, deployment handover docs.

### Out of Scope (unless explicitly approved later)
- Custom backend/CMS, auth, customer portal, billing/payments.
- Real-time chat, ticketing system, 24/7 support workflow.
- Paid third-party services, analytics, email delivery, cloud infra, DNS changes.
- Invented testimonials/certifications/partnerships/client logos/stats/case studies.
- Burmese translation content (structure must support later localization).

## 5. Functional Requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Global responsive navigation with logo, links (Home, Services, Solutions, Pricing, Resources, About, Contact), Get Started CTA, mobile menu | Must |
| FR-02 | Homepage sections: hero, tech stack, services overview, why choose, solutions, process, featured resources, final CTA, footer | Must |
| FR-03 | Services listing organized into 6 categories; each service includes overview/description/challenges/solutions/capabilities/technologies/benefits/CTA | Must |
| FR-04 | Service detail pages/sections when useful for SEO/UX with clean URLs | Should |
| FR-05 | Solutions page/sections for Startups, SMEs, Software Houses, Development Agencies with challenges and solutions | Must |
| FR-06 | Pricing page with 3 indicative packages (Starter $49, Standard $99, Advanced $199), comparison, inclusions/exclusions, FAQ, Request a Quote CTA | Must |
| FR-07 | Pricing displays indicative starting prices, monthly cadence, MMK quotation option via configurable presentation, custom enterprise quote path | Must |
| FR-08 | About page: company intro, mission, vision, values, engineering principles, technical expertise, why TheOpsLabs exists | Must |
| FR-09 | Resources hub: listing, detail pages, category filtering, related articles, SEO metadata; categories per brief | Should |
| FR-10 | Contact page/form: name, email, company, service of interest, message; frontend validation; configurable contact placeholders | Must |
| FR-11 | Contact submission shows clear integration status (no fake "sent" without configured backend) | Must |
| FR-12 | Footer: company intro, services links, useful links, contact info, social links, copyright | Must |
| FR-13 | CTAs route to Contact/quote flow with service context where practical | Should |
| FR-14 | Centralized config for site metadata, nav, services, pricing, contact/social placeholders, feature flags | Must |
| FR-15 | SEO essentials: per-page metadata, OG/Twitter, sitemap.xml, robots.txt, canonical URLs, structured data where appropriate | Must |

## 6. Non-Functional Requirements
| ID | Requirement | Priority |
|---|---|---|
| NFR-01 | **Performance:** optimized images/assets, minimal JS, Server Components by default, good Core Web Vitals posture | Must |
| NFR-02 | **Accessibility:** semantic HTML, keyboard nav, focus states, labels, contrast, alt text, ARIA only when needed | Must |
| NFR-03 | **Responsive:** mobile/tablet/desktop layouts; no horizontal overflow; usable nav/forms | Must |
| NFR-04 | **Security:** no secrets committed; env vars via `.env.example`; input validation; least privilege; no exposed infra details | Must |
| NFR-05 | **Maintainability:** TypeScript strict, modular components, consistent naming, no unnecessary deps, centralized content/config | Must |
| NFR-06 | **SEO:** clean URLs, semantic headings, internal links, metadata, indexable content, no keyword stuffing | Must |
| NFR-07 | **Reliability:** graceful error/empty/loading states; build passes before release | Must |
| NFR-08 | **Localization-ready:** English primary; structure supports Burmese later without major rewrite | Should |
| NFR-09 | **Privacy:** collect only necessary contact data; no undisclosed tracking; analytics only if approved | Must |

## 7. Content & Branding Requirements
- Use official TheOpsLabs logo as provided (no redesign/recolor/proportion changes). Logo asset path TBD.
- Brand colors: Navy `#101C2D`, Blue `#1685E8`, Purple `#6736DC`, Cyan `#28C8E8`, White `#FFFFFF`; blue-to-purple gradients selective.
- Tone: professional engineering, modern, trustworthy, clear.
- Tagline: "Engineering Reliable Infrastructure." Supporting: "Build. Automate. Operate. Scale."
- No fake testimonials, certifications, partnerships, client achievements, or stats.
- Technologies may be displayed; do not imply official vendor partnerships.
- Contact details/socials are configurable placeholders until real values are provided.

## 8. Technical Constraints
- Stack: Next.js (App Router), TypeScript strict, Tailwind CSS, Lucide Icons.
- Current stable compatible versions; package manager documented.
- No backend unless required by an approved feature.
- Deployment target options: Cloudflare Pages or suitable Next.js host; Vercel optional; GitHub Actions for CI/CD (all subject to approval).
- No git/deploy/paid-service actions without explicit authorization.

## 9. Assumptions / Open Questions
| ID | Item | Status |
|---|---|---|
| A-01 | Project root is `/home/sc3pt3r/theopslabs-portfolio` | Assumed (user to confirm) |
| A-02 | Official logo file path will be provided | Open (blocker for branding) |
| A-03 | Real contact email/social/Telegram/phone details will be provided | Open (use placeholders) |
| A-04 | Domain/canonical production URL | Open |
| A-05 | Contact form delivery mechanism (mailto, Formspree, Cloudflare Worker, etc.) | Open (needs approval; no cost by default) |
| A-06 | Analytics tool (none by default) | Open (needs approval) |
| A-07 | Hosting choice (Cloudflare Pages/Vercel/other) | Open (needs approval) |
| A-08 | MMK display method (manual rate/config note vs live rate API) | Assumed configurable/manual; no paid API |
| A-09 | Legal pages (Privacy/Terms) | Assumed not in MVP unless requested |
| A-10 | Initial resources content will be sample editorial content | Assumed; clearly labeled as editorial |

## 10. Dependencies
- Official logo asset.
- Confirmed contact/business details.
- Phase-by-phase approval for each implementation phase.
