export type NavItem = {
  label: string;
  href: string;
};

export type ContactChannel = {
  label: string;
  href: string;
  value: string;
};

export type ServiceIcon =
  | "server"
  | "cloud"
  | "workflow"
  | "ship"
  | "activity"
  | "bot";

export type ServiceCategory = {
  slug: string;
  name: string;
  description: string;
  icon: ServiceIcon;
};

export type ServiceDetail = ServiceCategory & {
  overview: string;
  challenges: string[];
  solutions: string[];
  capabilities: string[];
  technologies: string[];
  benefits: string[];
};

export type ValueProp = {
  title: string;
  description: string;
  icon: "shield" | "cpu" | "workflow" | "lock" | "headset" | "badge-dollar" | "book-open";
};

export type SolutionSegment = {
  slug: string;
  name: string;
  audience: string;
  challenges: string[];
  href: string;
};

export type SolutionDetail = {
  slug: string;
  name: string;
  audience: string;
  summary: string;
  challenges: string[];
  helps: string[];
  recommendedServices: { label: string; href: string }[];
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type ResourceSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ResourcePost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  type: "editorial";
  sections: ResourceSection[];
  relatedSlugs: string[];
};

export type PricingPlan = {
  slug: string;
  name: string;
  priceUsdMonthly: number;
  currencyLabel: string;
  period: string;
  target: string;
  description: string;
  supportHours: string;
  inclusions: string[];
  featured?: boolean;
  ctaLabel: string;
  ctaHref: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};
