export const siteConfig = {
  name: "TheOpsLabs",
  legalName: "TheOpsLabs",
  tagline: "Engineering Reliable Infrastructure.",
  supportingTagline: "Build. Automate. Operate. Scale.",
  description:
    "TheOpsLabs helps businesses build, deploy, secure, automate, and manage reliable infrastructure through professional DevOps and Cloud Engineering services.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "en-US",
  contact: {
    email: "",
    phone: "",
    location: "Myanmar",
  },
  socials: {
    linkedin: "",
    facebook: "",
    telegram: "",
    github: "",
  },
  cta: {
    primaryLabel: "Talk to an Engineer",
    primaryHref: "/contact",
    secondaryLabel: "Explore Our Services",
    secondaryHref: "/services",
  },
} as const;

export type SiteConfig = typeof siteConfig;
