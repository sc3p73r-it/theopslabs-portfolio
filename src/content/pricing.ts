import type { FaqItem, PricingPlan } from "@/types";

export const pricingPlans: PricingPlan[] = [
  {
    slug: "starter",
    name: "Starter",
    priceUsdMonthly: 49,
    currencyLabel: "USD",
    period: "month",
    target: "Small businesses and startups",
    description:
      "A practical starting point for businesses that need dependable Linux server management and basic visibility.",
    supportHours: "Up to 2 support hours/month",
    inclusions: [
      "Up to 2 Linux servers",
      "Basic infrastructure monitoring",
      "Security update coordination",
      "Monthly health report",
      "Business-hours support",
      "Up to 2 support hours/month",
    ],
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?plan=starter",
  },
  {
    slug: "standard",
    name: "Standard",
    priceUsdMonthly: 99,
    currencyLabel: "USD",
    period: "month",
    target: "Growing startups and software teams",
    description:
      "For teams that need managed servers, container support, and CI/CD pipeline maintenance with regular operational care.",
    supportHours: "Up to 4 support hours/month",
    inclusions: [
      "Up to 3 Linux servers",
      "Docker management",
      "CI/CD pipeline maintenance",
      "Monitoring and alerting",
      "Monthly maintenance",
      "Up to 4 support hours/month",
    ],
    featured: true,
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?plan=standard",
  },
  {
    slug: "advanced",
    name: "Advanced",
    priceUsdMonthly: 199,
    currencyLabel: "USD",
    period: "month",
    target: "Growing businesses with established infrastructure",
    description:
      "For organizations operating a cloud environment that needs automation, Kubernetes/GitOps support, and deeper operational visibility.",
    supportHours: "Up to 8 support hours/month",
    inclusions: [
      "One agreed cloud environment",
      "Terraform support",
      "CI/CD maintenance",
      "Kubernetes / GitOps support",
      "Monitoring and centralized logging",
      "Scheduled operational review",
      "Up to 8 support hours/month",
    ],
    ctaLabel: "Request a Quote",
    ctaHref: "/contact?plan=advanced",
  },
];

export const pricingExclusions = [
  "Third-party cloud provider costs (AWS, VPS, domains, licenses, etc.) are separate.",
  "Additional support hours beyond the included monthly allocation are charged separately.",
  "24/7 support is not included unless explicitly contracted in a custom agreement.",
  "Emergency, after-hours, or out-of-scope project work is quoted separately.",
  "Unlimited support is not included in any package.",
];

export const pricingNotes = [
  "Prices shown are indicative starting prices and may vary based on scope, environment size, and service requirements.",
  "Package scope and pricing can be adjusted based on your client infrastructure and operational needs.",
  "Custom enterprise quotations are available for larger or specialized environments.",
  "MMK quotations are available on request through configurable quote presentation.",
];

export const pricingFaqs: FaqItem[] = [
  {
    question: "Are these prices fixed?",
    answer:
      "No. The listed prices are indicative starting prices. Final pricing depends on your infrastructure size, complexity, and required scope of work.",
  },
  {
    question: "Are cloud provider costs included?",
    answer:
      "No. Third-party costs such as cloud infrastructure, VPS hosting, domains, and software licenses are billed separately from TheOpsLabs managed service fees.",
  },
  {
    question: "Do you offer 24/7 support?",
    answer:
      "24/7 support is not included in standard packages. It may be arranged only when explicitly contracted as part of a custom agreement.",
  },
  {
    question: "What happens if I need more support hours?",
    answer:
      "Additional support hours beyond the included monthly allocation can be provided and are charged separately based on scope and availability.",
  },
  {
    question: "Can I request a custom package?",
    answer:
      "Yes. If your requirements do not fit a standard package, TheOpsLabs can provide a custom quotation based on your environment and goals.",
  },
  {
    question: "Can I get a quotation in MMK?",
    answer:
      "Yes. MMK quotations can be provided on request. Final amounts are confirmed in the quotation based on the agreed scope.",
  },
];
