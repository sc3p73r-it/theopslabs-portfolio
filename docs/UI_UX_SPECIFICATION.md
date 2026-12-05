# UI_UX_SPECIFICATION.md — TheOpsLabs Website

## 1. Purpose
Page-level UX/UI behavior spec for Phase 4+ implementation. Mobile-first, responsive, accessible.

## 2. Global UX Rules
- **Layout:** max-width container, consistent section spacing, clear heading hierarchy, one primary CTA area per section.
- **Responsive:** mobile (<=640), tablet (641-1024), desktop (>1024). No horizontal overflow.
- **Navigation:** sticky header (optional subtle blur/border on scroll), visible active state, skip-to-content link.
- **Mobile nav:** hamburger opens drawer/panel; focus trap; Esc closes; click outside closes; body scroll lock while open.
- **Accessibility:** semantic landmarks, keyboard operable controls, visible focus, labels/errors for inputs, `aria-expanded`/`aria-controls` for toggles, `aria-live` for form status.
- **Content:** no invented testimonials/certs/partners/stats/contact details. Show contact channels only when configured.
- **Motion:** subtle transitions; respect `prefers-reduced-motion`.

## 3. Global Components Behavior
### Header
- Left: official logo. Right: nav links + Get Started CTA.
- Desktop: inline links. Mobile: menu button -> overlay/panel with stacked links + CTA.
- Active route indicated by color/underline (not color alone for critical meaning).

### Footer
- Brand intro + logo.
- Link columns: Services, Company, Resources/Useful Links.
- Contact/social area: render configured channels only; show "Contact details coming soon" or omit empty items (implementation choice, must not fake).
- Bottom bar: copyright `© {year} TheOpsLabs. All rights reserved.`

### CTA Band
- Dark navy background, concise heading, one primary + optional secondary CTA.

## 4. Page Specs

### Home (`/`)
1. **Hero (dark navy):** headline "Build. Deploy. Scale. We Manage Your Infrastructure." + supporting copy + primary "Talk to an Engineer" + secondary "Explore Our Services". Right/behind: subtle technical/network visual.
2. **Tech Stack:** labeled grid/list (AWS, Linux, Docker, Kubernetes, Terraform, GitHub Actions, GitLab CI/CD, ArgoCD, Prometheus, Grafana). Neutral presentation; no "partners".
3. **Services Overview:** 6 cards with icon, name, short value, link.
4. **Why Choose TheOpsLabs:** 6 benefit items with icon/title/short text.
5. **Solutions for Businesses:** 3 segment cards (Startups/SMEs/Software Houses) linking to Solutions.
6. **Working Process:** 5-step horizontal (desktop)/vertical (mobile) flow: Discover -> Design -> Implement -> Automate -> Manage.
7. **Featured Resources:** 3 article cards.
8. **Final CTA:** "Let's Build Reliable Infrastructure Together." + contact CTA.

### Services (`/services`)
- Intro hero: scope of managed DevOps/cloud services.
- 6 category sections/cards, each with overview, key capabilities, technologies, benefits, CTA.
- Optional detail links to `/services/[slug]`.

### Service Detail (`/services/[slug]`)
- Hero with category name + summary.
- Sections: Business Challenges, Proposed Solutions, Key Capabilities, Technologies, Business Benefits.
- Sidebar/inline CTA: Talk to an Engineer / Request a Quote.
- Related services links.

### Solutions (`/solutions`)
- Segment blocks for Startups, SMEs, Software Houses, Development Agencies.
- Each: pain points, how TheOpsLabs helps, recommended services, CTA.
- Scannable cards/lists; no dense paragraphs.

### Pricing (`/pricing`)
- 3 plan cards (Starter/Standard/Advanced) with price, target, inclusions, support hours, CTA.
- Comparison table (desktop) / stacked cards (mobile).
- "What's included / excluded" block.
- FAQ accordion (keyboard accessible).
- MMK quotation note: configurable/manual quote path; no live rate claim.
- Prominent limits: indicative starting prices, third-party cloud costs separate, additional support charged separately, no unlimited support, no 24/7 unless contracted.

### About (`/about`)
- Company intro, mission, vision, values, engineering principles, technical expertise, why TheOpsLabs exists.
- Trust through transparency/process; no invented history/stats/team/certs.

### Resources (`/resources`)
- Category filter chips/buttons (all + categories).
- Article card grid: title, excerpt, category, date/read time.
- Empty state: "No articles in this category yet."
- Pagination not required for MVP small set.

### Resource Detail (`/resources/[slug]`)
- Title/meta/category; structured article body.
- Related articles.
- CTA to contact/services.

### Contact (`/contact`)
- Intro + expectations (business-hours scope unless configured otherwise).
- Form: Name, Email, Company, Service of interest, Message.
- Contact channel panel (config-driven).
- Submission states:
  - **invalid:** inline field errors, focus first invalid.
  - **submitting:** disable submit, loading label.
  - **success:** only when real backend confirms.
  - **not configured:** clear notice + alternative contact channel.
  - **error:** retry-safe message, no sensitive details.

## 5. Form UX / Validation
| Field | Rule | Message example |
|---|---|---|
| Name | required, min 2 chars | "Please enter your name." |
| Email | required, valid email | "Please enter a valid email address." |
| Company | optional | - |
| Service of interest | required selection | "Please select a service." |
| Message | required, min 10 chars | "Please tell us a bit about your needs." |

## 6. States
- **Loading:** skeletons/spinners minimal; avoid layout shift.
- **Empty:** explicit friendly message.
- **Error:** actionable, non-technical.
- **404:** branded not-found with Home/Contact links.

## 7. Responsive Behavior
- Hero: 2-col desktop, stacked mobile.
- Cards: 3/2/1 columns by breakpoint.
- Comparison table: horizontal scroll only as last resort; prefer stacked mobile layout.
- Tap targets >= 44px; form inputs full width on mobile.

## 8. SEO/Content UX
- One H1 per page; descriptive H2/H3s.
- Breadcrumb/clear page headings.
- Internal CTAs contextual to page.
- Metadata/OG per page (handled in technical implementation).
