import type { ResourcePost } from "@/types";

export const resourceCategories = [
  "DevOps",
  "AWS Cloud",
  "Linux Administration",
  "Kubernetes",
  "Terraform",
  "CI/CD",
  "GitOps",
  "Monitoring",
  "AI Automation",
] as const;

export const resources: ResourcePost[] = [
  {
    slug: "ci-cd-pipeline-basics-for-growing-teams",
    title: "CI/CD Pipeline Basics for Growing Teams",
    excerpt:
      "A practical guide to moving from manual deployments to reliable automated delivery workflows.",
    category: "CI/CD",
    publishedAt: "2026-10-01",
    readingTime: "6 min read",
    type: "editorial",
    sections: [
      {
        heading: "Why CI/CD matters",
        paragraphs: [
          "Manual deployments often create delays, inconsistent releases, and avoidable production risk. A CI/CD pipeline gives teams a repeatable way to build, test, and deploy changes.",
          "For growing teams, the goal is not complexity. The goal is a reliable path from code to production with clear checks and rollback options.",
        ],
      },
      {
        heading: "A simple starting pipeline",
        paragraphs: [
          "Start with a small pipeline that runs on every pull request and main-branch change. Keep each step visible and easy to debug.",
        ],
        bullets: [
          "Install dependencies and run lint checks",
          "Run automated tests relevant to the change",
          "Build the application artifact or container image",
          "Deploy to staging before production",
          "Require review and clear release approvals",
        ],
      },
      {
        heading: "Operational habits that help",
        paragraphs: [
          "Pipelines work best when ownership is clear. Document how releases work, monitor failures, and keep rollback steps ready.",
          "As your system grows, add security scans, environment promotion rules, and deployment metrics without making the workflow hard to understand.",
        ],
      },
    ],
    relatedSlugs: ["gitops-workflow-explained", "getting-started-with-monitoring-prometheus-grafana"],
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
    sections: [
      {
        heading: "Start with the basics",
        paragraphs: [
          "Linux hardening does not need to be complicated to be effective. Most risk comes from weak defaults, delayed updates, and unclear access control.",
          "A practical checklist helps teams apply consistent security controls across every server.",
        ],
      },
      {
        heading: "Core hardening actions",
        paragraphs: ["Focus on controls that reduce common attack paths and improve operational visibility."],
        bullets: [
          "Use SSH keys and disable unnecessary password access",
          "Apply least-privilege user and sudo permissions",
          "Configure firewall rules for only required ports",
          "Enable timely security updates and patch routines",
          "Set up backups and test restore procedures",
          "Collect logs and monitor critical services",
        ],
      },
      {
        heading: "Maintain over time",
        paragraphs: [
          "Hardening is not a one-time task. Review access, patch status, backups, and exposed services regularly.",
          "Document server roles and changes so future troubleshooting and audits are faster and safer.",
        ],
      },
    ],
    relatedSlugs: ["getting-started-with-monitoring-prometheus-grafana", "practical-aws-cost-optimization-tips"],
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
    sections: [
      {
        heading: "What to monitor first",
        paragraphs: [
          "Good monitoring starts with the signals that affect users and operations. Avoid collecting every metric before you know what matters.",
          "Begin with infrastructure health, application availability, and a few service-level indicators.",
        ],
      },
      {
        heading: "A practical Prometheus and Grafana setup",
        paragraphs: ["Prometheus collects metrics, while Grafana helps teams visualize and understand them."],
        bullets: [
          "Track CPU, memory, disk, and network fundamentals",
          "Monitor service uptime and response behavior",
          "Create dashboards for daily operational checks",
          "Add alerts for actionable conditions, not noise",
          "Document who responds and what each alert means",
        ],
      },
      {
        heading: "Make alerts useful",
        paragraphs: [
          "An alert should be clear, actionable, and tied to impact. Too many noisy alerts reduce trust in monitoring.",
          "Review dashboards and alert rules after incidents so the system keeps improving.",
        ],
      },
    ],
    relatedSlugs: ["linux-server-hardening-checklist", "kubernetes-basics-for-software-teams"],
  },
  {
    slug: "kubernetes-basics-for-software-teams",
    title: "Kubernetes Basics for Software Teams",
    excerpt:
      "A clear introduction to Kubernetes concepts, workloads, and operational considerations.",
    category: "Kubernetes",
    publishedAt: "2026-10-22",
    readingTime: "7 min read",
    type: "editorial",
    sections: [
      {
        heading: "When Kubernetes is useful",
        paragraphs: [
          "Kubernetes can help teams run containerized applications consistently across environments. It is most useful when you need scalable deployments, standardized operations, or platform-level controls.",
          "It also adds operational complexity, so teams should adopt it with clear goals and ownership.",
        ],
      },
      {
        heading: "Core concepts to understand",
        paragraphs: ["A few foundational objects cover most early use cases."],
        bullets: [
          "Pods run containers",
          "Deployments manage application rollouts",
          "Services expose applications inside or outside the cluster",
          "Ingress handles HTTP routing",
          "ConfigMaps and Secrets manage runtime configuration",
        ],
      },
      {
        heading: "Operational readiness",
        paragraphs: [
          "Before production use, plan for monitoring, backups, access control, resource limits, and upgrade procedures.",
          "A simple, well-documented cluster is usually better than an over-engineered platform.",
        ],
      },
    ],
    relatedSlugs: ["gitops-workflow-explained", "terraform-iac-starter-guide"],
  },
  {
    slug: "terraform-iac-starter-guide",
    title: "Terraform IaC Starter Guide",
    excerpt:
      "How Infrastructure as Code helps teams manage cloud resources safely and consistently.",
    category: "Terraform",
    publishedAt: "2026-10-29",
    readingTime: "7 min read",
    type: "editorial",
    sections: [
      {
        heading: "Why use Infrastructure as Code",
        paragraphs: [
          "Manual cloud changes are hard to track and easy to drift over time. Infrastructure as Code (IaC) makes infrastructure changes reviewable, repeatable, and version-controlled.",
          "Terraform is a common choice for managing cloud resources with a clear workflow.",
        ],
      },
      {
        heading: "A safe Terraform workflow",
        paragraphs: ["Keep the workflow simple and consistent across environments."],
        bullets: [
          "Store code in version control",
          "Use remote state with locking where appropriate",
          "Review `plan` output before applying changes",
          "Separate environments and sensitive variables",
          "Document modules and ownership",
        ],
      },
      {
        heading: "Start small",
        paragraphs: [
          "Begin with a limited scope such as networking or a single service. Avoid importing every resource into automation at once.",
          "Good IaC practices reduce risk and make future cloud changes easier to manage.",
        ],
      },
    ],
    relatedSlugs: ["practical-aws-cost-optimization-tips", "gitops-workflow-explained"],
  },
  {
    slug: "practical-aws-cost-optimization-tips",
    title: "Practical AWS Cost Optimization Tips",
    excerpt:
      "Simple ways to improve cloud cost visibility and reduce avoidable infrastructure spend.",
    category: "AWS Cloud",
    publishedAt: "2026-11-05",
    readingTime: "6 min read",
    type: "editorial",
    sections: [
      {
        heading: "Build visibility first",
        paragraphs: [
          "Cost optimization starts with understanding what you run and why. Without visibility, teams often cut the wrong resources or miss obvious waste.",
          "Use tagging, budgets, and regular reviews to make cloud spending understandable.",
        ],
      },
      {
        heading: "Common optimization areas",
        paragraphs: ["Many cost improvements come from routine operational hygiene."],
        bullets: [
          "Right-size over-provisioned compute and databases",
          "Remove unused volumes, snapshots, and idle resources",
          "Review data transfer and storage patterns",
          "Use scheduling for non-production environments",
          "Set budget alerts and ownership for cost reviews",
        ],
      },
      {
        heading: "Balance cost and reliability",
        paragraphs: [
          "Cost reduction should not weaken reliability or security. Evaluate changes against performance, availability, and recovery needs.",
          "Small regular reviews are usually more effective than one-time cost-cutting efforts.",
        ],
      },
    ],
    relatedSlugs: ["terraform-iac-starter-guide", "linux-server-hardening-checklist"],
  },
  {
    slug: "gitops-workflow-explained",
    title: "GitOps Workflow Explained",
    excerpt:
      "How Git-based delivery improves deployment consistency, auditability, and rollback confidence.",
    category: "GitOps",
    publishedAt: "2026-11-12",
    readingTime: "6 min read",
    type: "editorial",
    sections: [
      {
        heading: "What GitOps means",
        paragraphs: [
          "GitOps uses Git as the source of truth for desired system state. Changes are made through version-controlled updates, then applied by automated delivery tools.",
          "This approach improves traceability and makes environments easier to understand.",
        ],
      },
      {
        heading: "Benefits for teams",
        paragraphs: ["GitOps can make deployments safer when paired with good review and monitoring practices."],
        bullets: [
          "Clear change history through pull requests",
          "More consistent environments",
          "Easier rollback to a known state",
          "Better separation of build and deploy responsibilities",
        ],
      },
      {
        heading: "Adopt gradually",
        paragraphs: [
          "Start with one service or environment and define repository structure early. Keep secrets, access control, and promotion rules explicit.",
          "GitOps works best when the team already has basic CI and observability in place.",
        ],
      },
    ],
    relatedSlugs: ["ci-cd-pipeline-basics-for-growing-teams", "kubernetes-basics-for-software-teams"],
  },
  {
    slug: "practical-ai-automation-for-business-operations",
    title: "Practical AI Automation for Business Operations",
    excerpt:
      "Where AI and workflow automation can reduce repetitive work without adding unnecessary complexity.",
    category: "AI Automation",
    publishedAt: "2026-11-19",
    readingTime: "6 min read",
    type: "editorial",
    sections: [
      {
        heading: "Start with a real workflow problem",
        paragraphs: [
          "AI automation is most useful when it removes a clear bottleneck. Focus on repetitive, time-consuming tasks with measurable outcomes.",
          "Avoid adding AI where a simple rule, form, or script would be easier to maintain.",
        ],
      },
      {
        heading: "Good early use cases",
        paragraphs: ["Small, controlled workflows are easier to validate and improve."],
        bullets: [
          "Internal knowledge assistants for common questions",
          "Support triage and response drafting",
          "Document summarization and routing",
          "Notification and approval workflow automation",
          "Operational runbook assistance for teams",
        ],
      },
      {
        heading: "Keep humans in control",
        paragraphs: [
          "Define boundaries, review points, and data-handling rules before rollout. Sensitive actions should require human approval.",
          "Practical automation should make work clearer and safer, not harder to audit.",
        ],
      },
    ],
    relatedSlugs: ["ci-cd-pipeline-basics-for-growing-teams", "practical-aws-cost-optimization-tips"],
  },
];

export function getAllResources(): ResourcePost[] {
  return [...resources].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getResourceBySlug(slug: string): ResourcePost | undefined {
  return resources.find((post) => post.slug === slug);
}

export function getRelatedResources(slugs: string[]): ResourcePost[] {
  return slugs
    .map((slug) => getResourceBySlug(slug))
    .filter((post): post is ResourcePost => Boolean(post));
}
