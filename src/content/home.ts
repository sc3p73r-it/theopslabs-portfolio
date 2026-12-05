import type {
  ProcessStep,
  ResourcePost,
  ServiceCategory,
  SolutionSegment,
  ValueProp,
} from "@/types";

export const techStack = [
  "AWS",
  "Linux",
  "Docker",
  "Kubernetes",
  "Terraform",
  "GitHub Actions",
  "GitLab CI/CD",
  "ArgoCD",
  "Prometheus",
  "Grafana",
] as const;

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "infrastructure-management",
    name: "Infrastructure Management",
    description:
      "Linux server administration, hardening, backups, and reliable day-to-day operations.",
    icon: "server",
  },
  {
    slug: "cloud-infrastructure",
    name: "Cloud Infrastructure",
    description:
      "AWS infrastructure design, management, IaC, and cost-aware cloud operations.",
    icon: "cloud",
  },
  {
    slug: "devops-cicd-automation",
    name: "DevOps & CI/CD Automation",
    description:
      "Automated build, test, and deployment pipelines that reduce manual release risk.",
    icon: "workflow",
  },
  {
    slug: "kubernetes-gitops",
    name: "Kubernetes & GitOps",
    description:
      "Kubernetes setup, GitOps delivery, and operational support for scalable workloads.",
    icon: "ship",
  },
  {
    slug: "monitoring-observability",
    name: "Monitoring & Observability",
    description:
      "Metrics, logs, alerts, and dashboards that make infrastructure health visible.",
    icon: "activity",
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    description:
      "Practical AI integrations and workflow automation for business and DevOps operations.",
    icon: "bot",
  },
];

export const valueProps: ValueProp[] = [
  {
    title: "Practical Engineering Expertise",
    description:
      "Hands-on DevOps and cloud engineering focused on real operational needs.",
    icon: "cpu",
  },
  {
    title: "Infrastructure Automation",
    description:
      "Repeatable automation for provisioning, deployment, and routine operations.",
    icon: "workflow",
  },
  {
    title: "Security-Focused Operations",
    description:
      "Security-minded configuration, access control, and maintenance practices.",
    icon: "lock",
  },
  {
    title: "Reliable Technical Support",
    description:
      "Clear scoped support to help keep your systems stable and maintainable.",
    icon: "headset",
  },
  {
    title: "Transparent Pricing",
    description:
      "Indicative packages with clear inclusions, limits, and quote-based customization.",
    icon: "badge-dollar",
  },
  {
    title: "Documentation & Knowledge Transfer",
    description:
      "Operational documentation so your team understands what was built and why.",
    icon: "book-open",
  },
];

export const solutionSegments: SolutionSegment[] = [
  {
    slug: "startups",
    name: "Startups",
    audience: "For teams building fast without a dedicated DevOps hire",
    challenges: [
      "Manual deployments slow releases",
      "Infrastructure setup is complex",
      "Limited monitoring and automation",
    ],
    href: "/solutions#startups",
  },
  {
    slug: "smes",
    name: "SMEs",
    audience: "For businesses that need stable, secure IT operations",
    challenges: [
      "Unmanaged Linux servers",
      "Backup and recovery concerns",
      "Limited in-house technical resources",
    ],
    href: "/solutions#smes",
  },
  {
    slug: "software-houses",
    name: "Software Houses",
    audience: "For development teams managing delivery at scale",
    challenges: [
      "Manual CI/CD workflows",
      "Kubernetes operations overhead",
      "Complex environments and releases",
    ],
    href: "/solutions#software-houses",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description: "Understand your business goals, current systems, and operational constraints.",
  },
  {
    step: "02",
    title: "Design",
    description: "Plan a practical architecture and delivery approach aligned to your needs.",
  },
  {
    step: "03",
    title: "Implement",
    description: "Build and configure infrastructure, pipelines, and automation safely.",
  },
  {
    step: "04",
    title: "Automate",
    description: "Reduce manual work with repeatable deployments, checks, and workflows.",
  },
  {
    step: "05",
    title: "Manage",
    description: "Monitor, maintain, and improve systems with clear operational visibility.",
  },
];

export const featuredResources: Pick<ResourcePost, "slug" | "title" | "excerpt" | "category" | "publishedAt" | "readingTime" | "type">[] = [
  {
    slug: "ci-cd-pipeline-basics-for-growing-teams",
    title: "CI/CD Pipeline Basics for Growing Teams",
    excerpt:
      "A practical guide to moving from manual deployments to reliable automated delivery workflows.",
    category: "CI/CD",
    publishedAt: "2026-10-01",
    readingTime: "6 min read",
    type: "editorial",
  },
  {
    slug: "linux-server-hardening-checklist",
    title: "Linux Server Hardening Checklist for SMEs",
    excerpt:
      "Essential security and maintenance steps to reduce risk on production Linux servers.",
    category: "Linux Administration",
    publishedAt: "2026-10-08",
    readingTime: "7 min read",
    type: "editorial",
  },
  {
    slug: "getting-started-with-monitoring-prometheus-grafana",
    title: "Getting Started with Monitoring Using Prometheus and Grafana",
    excerpt:
      "How to build basic visibility into infrastructure health with metrics, dashboards, and alerts.",
    category: "Monitoring",
    publishedAt: "2026-10-15",
    readingTime: "8 min read",
    type: "editorial",
  },
];
