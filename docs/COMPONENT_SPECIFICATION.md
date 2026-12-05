# COMPONENT_SPECIFICATION.md — TheOpsLabs Website

## 1. Purpose
Reusable component inventory and contracts for Phase 4+ implementation. Keeps UI consistent and business-data-driven.

## 2. Conventions
- **Default:** Server Components.
- **Client Components (`"use client"`):** only where state/effects/browser APIs required.
- **Props:** typed interfaces in `src/types/` or local when isolated.
- **Styling:** Tailwind utilities + design tokens; no inline style except unavoidable dynamic values.
- **Content:** passed via props from page/content config; no hardcoded business data in UI primitives.

## 3. Component Inventory

### Layout (Server)
| Component | Purpose | Key Props | Notes |
|---|---|---|---|
| `SiteHeader` | Top nav + logo + CTA | `navItems`, `cta` | Renders `MobileNav` client island |
| `SiteFooter` | Footer links/contact/copyright | `columns`, `contact`, `socials` | Hide unconfigured channels |
| `Container` | Max-width wrapper | `size?`, `className?`, `children` | `default/wide` |
| `Section` | Vertical section wrapper | `id?`, `tone? ('light'|'dark')`, `eyebrow?`, `title?`, `description?` | Consistent spacing |
| `PageHero` | Inner-page hero | `eyebrow?`, `title`, `description`, `actions?` | H1 owner |

### Navigation (Mixed)
| Component | Type | Purpose | Key Props / State |
|---|---|---|---|
| `MainNav` | Server | Desktop links | `items`, `activePath` |
| `MobileNav` | Client | Mobile menu | `items`, `open`, toggle/close, focus trap, Esc |
| `NavLink` | Server | Styled link/active | `href`, `label`, `active?` |

### UI Primitives (Server unless noted)
| Component | Purpose | Key Props | States |
|---|---|---|---|
| `Button` | Action button | `variant('primary'|'secondary'|'ghost')`, `size`, `asChild?` | default/hover/focus/disabled/loading |
| `LinkButton` | Link styled as button | `href`, variant/size | hover/focus |
| `Card` | Surface container | `tone?`, `className?` | default/hover(optional) |
| `Badge` | Small label | `variant` | default |
| `SectionHeading` | Eyebrow/title/desc | `eyebrow?`, `title`, `description?`, `align?` | - |
| `Icon` wrapper | Lucide icon sizing | `name`/icon, `size` | decorative (`aria-hidden`) |

### Domain / Sections (Server unless noted)
| Component | Purpose | Key Props |
|---|---|---|
| `HeroSection` | Home hero | `headline`, `description`, `primaryCta`, `secondaryCta` |
| `TechStackSection` | Technology list | `items[]` (name, icon optional) |
| `ServicesOverview` | 6 category cards | `services[]` |
| `ServiceCard` | Service summary card | `service` |
| `ServiceCategorySection` | Detailed category block | `category` |
| `WhyChooseSection` | Value props | `items[]` |
| `SolutionsPreview` | Segment cards | `segments[]` |
| `SolutionSegment` | Segment detail | `segment` |
| `ProcessSteps` | 5-step process | `steps[]` |
| `FeaturedResources` | Resource cards | `posts[]` |
| `ResourceCard` | Resource summary | `post` |
| `ResourceFilters` | Category filter (Client) | `categories`, `active`, `onChange` |
| `PricingCard` | Plan card | `plan`, `featured?` |
| `PricingComparison` | Plan comparison | `plans[]` |
| `PricingFaq` | FAQ accordion (Client) | `items[]` |
| `CtaBand` | Final CTA | `title`, `description`, `primaryCta` |

### Forms (Client)
| Component | Purpose | Key Props / State |
|---|---|---|
| `ContactForm` | Inquiry form | fields, `serviceOptions`, submit state (`idle|submitting|success|error|not-configured`) |
| `FormField` | Label/input/error wrapper | `id`, `label`, `error?`, `required?` |
| `SelectField` | Service select | `options`, `value`, `error?` |
| `TextareaField` | Message input | `rows`, `error?` |

## 4. Client/Server Boundary
- Client: `MobileNav`, `ResourceFilters`, `ContactForm`, `PricingFaq` (if interactive), any component using `useState`/`useEffect`/event handlers.
- Server: all other layout/section/cards/content rendering.
- Keep client islands leaf-level; pass serializable props.

## 5. Accessibility Requirements by Component
- `MobileNav`: button `aria-label`, `aria-expanded`, `aria-controls`; focus trap; Esc/overlay close; restore focus to trigger.
- `PricingFaq`: button + region (`aria-expanded`, `aria-controls`), keyboard Enter/Space.
- `ContactForm`: labels tied to inputs, error `aria-describedby`, status `aria-live="polite"`, focus first invalid.
- `ResourceFilters`: use buttons/radios with visible selected state and accessible name.
- Links/buttons: discernible text; external links announce behavior if needed.

## 6. Content Contracts (summary)
- Nav item: `{ label, href }`
- Service: `{ slug, name, summary, challenges, solutions, capabilities, technologies, benefits }`
- Plan: `{ name, priceUsdMonthly, period, target, inclusions, supportHours, featured?, notes? }`
- Resource: `{ slug, title, excerpt, category, publishedAt, readingTime }`
- FAQ: `{ question, answer }`

## 7. Testing Checklist (when implemented)
- Render with real config/content and empty optional values.
- Keyboard-only navigation for nav, filters, FAQ, form.
- Mobile 320px width no overflow.
- Form validation and not-configured submission state.
- No console errors; lint/typecheck/build pass.
