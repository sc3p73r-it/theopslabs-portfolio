# SITEMAP.md — TheOpsLabs Website

## 1. Site Structure (MVP)
```text
/
├── /services
│   └── /services/[slug]            (recommended: 6 category detail pages)
├── /solutions
├── /pricing
├── /about
├── /resources
│   └── /resources/[slug]
├── /contact
├── /sitemap.xml                    (system)
├── /robots.txt                     (system)
└── 404 not-found                   (system)
```

## 2. Primary Navigation
- Logo (-> `/`)
- Home (`/`)
- Services (`/services`)
- Solutions (`/solutions`)
- Pricing (`/pricing`)
- Resources (`/resources`)
- About (`/about`)
- Contact (`/contact`)
- CTA button: **Get Started** (-> `/contact` or quote context)

Footer nav groups: Company (About, Contact), Services (6 categories), Resources (top categories/posts), Legal/utility (only if added later), Social/contact placeholders.

## 3. Page Inventory

| Route | Goal | Primary CTA | Key Sections | SEO Intent |
|---|---|---|---|---|
| `/` | Explain value and drive inquiry | Talk to an Engineer | Hero, Tech Stack, Services Overview, Why Choose, Solutions for Businesses, Working Process, Featured Resources, Final CTA | DevOps/Cloud MSP Myanmar |
| `/services` | Show full service catalog | Request Consultation | Intro, 6 category blocks, capabilities/tech, CTA | DevOps services Myanmar |
| `/services/[slug]` | Deep-dive category for SEO/conversion | Talk to an Engineer | Overview, challenges, solutions, capabilities, technologies, benefits, related services, CTA | Category-specific (AWS/K8s/Linux/CI-CD/etc.) |
| `/solutions` | Map offerings to business segments | Request a Quote | Startup, SME, Software House, Agency segments; pains/solutions | Managed DevOps for startups/SMEs |
| `/pricing` | Qualify leads with transparent packages | Request a Quote | 3 plans, comparison, inclusions/exclusions, FAQ, custom quote | Managed DevOps pricing Myanmar |
| `/about` | Build trust with mission/principles | Contact Us | Intro, mission, vision, values, engineering principles, expertise, why | About TheOpsLabs |
| `/resources` | Demonstrate expertise / SEO content hub | Read/Contact | Category filter, article cards, featured posts | DevOps/AWS/Linux/K8s guides |
| `/resources/[slug]` | Deliver useful technical content | Related/Contact | Meta, article body, related posts, CTA | Long-tail technical queries |
| `/contact` | Capture qualified inquiry | Submit Inquiry | Contact form, service interest, contact channels, response expectation | Contact DevOps engineer Myanmar |

## 4. Service Detail Slugs (recommended)
- `infrastructure-management`
- `cloud-infrastructure`
- `devops-cicd-automation`
- `kubernetes-gitops`
- `monitoring-observability`
- `ai-automation`

## 5. Resource Categories (confirmed)
- DevOps
- AWS Cloud
- Linux Administration
- Kubernetes
- Terraform
- CI/CD
- GitOps
- Monitoring
- AI Automation

## 6. Internal Linking Rules
- Every page reaches contact within 1 click (nav CTA/footer/section CTA).
- Home -> Services/Solutions/Pricing/Resources/Contact.
- Services cards -> service detail or contact with service context.
- Pricing cards -> contact/quote with plan context.
- Resources -> related resources + relevant service/contact CTA.
- Footer includes all primary pages and top service links.

## 7. CTA Map
| CTA | Placement | Destination |
|---|---|---|
| Talk to an Engineer | Hero, service details, final CTA | `/contact` |
| Explore Our Services | Hero | `/services` |
| Get Started | Header | `/contact` |
| Request a Quote | Pricing, solutions | `/contact` (quote intent) |
| Read Resources / View Article | Resources sections | `/resources` / slug |

## 8. Non-Goals (Sitemap)
- No login/dashboard/client portal.
- No blog admin/CMS UI.
- No fake case-study/testimonial pages.
- No legal pages unless requested (can add `/privacy`, `/terms` later).
