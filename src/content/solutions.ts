import type { SolutionDetail } from "@/types";

export const solutionDetails: SolutionDetail[] = [
  {
    slug: "startups",
    name: "Startups",
    audience: "For teams building fast without a dedicated DevOps hire",
    summary:
      "Startups need to move quickly without compromising reliability. TheOpsLabs helps you set up practical infrastructure and delivery workflows so your team can focus on product development.",
    challenges: [
      "No dedicated DevOps engineer on the team",
      "Manual application deployments slowing releases",
      "Infrastructure setup complexity and unclear best practices",
      "Limited operational budgets",
      "Lack of monitoring and automation",
    ],
    helps: [
      "Managed DevOps support with clear scope and priorities",
      "CI/CD automation for consistent, repeatable deployments",
      "Cloud infrastructure setup aligned to your stage and budget",
      "Deployment automation to reduce manual release steps",
      "Infrastructure monitoring for visibility into system health",
    ],
    recommendedServices: [
      { label: "DevOps & CI/CD Automation", href: "/services#devops-cicd-automation" },
      { label: "Cloud Infrastructure", href: "/services#cloud-infrastructure" },
      { label: "Monitoring & Observability", href: "/services#monitoring-observability" },
    ],
  },
  {
    slug: "smes",
    name: "SMEs",
    audience: "For businesses that need stable, secure IT operations",
    summary:
      "Small and medium businesses depend on reliable systems but often lack dedicated operations staff. TheOpsLabs provides managed infrastructure support to keep your servers and cloud environments stable and secure.",
    challenges: [
      "Unmanaged Linux servers and inconsistent maintenance",
      "Infrastructure reliability problems affecting business operations",
      "Backup and recovery concerns",
      "Security configuration issues and patching gaps",
      "Limited technical resources for day-to-day operations",
    ],
    helps: [
      "Managed Linux infrastructure administration and maintenance",
      "Cloud management for secure, organized environments",
      "Monitoring and alerting to detect issues early",
      "Backup configuration and recovery readiness planning",
      "Practical infrastructure maintenance with documented changes",
    ],
    recommendedServices: [
      { label: "Infrastructure Management", href: "/services#infrastructure-management" },
      { label: "Cloud Infrastructure", href: "/services#cloud-infrastructure" },
      { label: "Monitoring & Observability", href: "/services#monitoring-observability" },
    ],
  },
  {
    slug: "software-houses",
    name: "Software Houses",
    audience: "For development teams managing delivery at scale",
    summary:
      "Software teams need reliable delivery pipelines and scalable infrastructure. TheOpsLabs helps streamline CI/CD, container platforms, and operational workflows so your developers can ship with confidence.",
    challenges: [
      "Manual deployment workflows and inconsistent releases",
      "Complex development and staging environments",
      "Kubernetes operations and maintenance overhead",
      "CI/CD pipeline maintenance burden",
      "Infrastructure scaling challenges as products grow",
    ],
    helps: [
      "CI/CD implementation for faster, safer release workflows",
      "Docker and Kubernetes setup and operational support",
      "GitOps practices for controlled, auditable deployments",
      "Terraform automation for repeatable infrastructure changes",
      "Managed infrastructure support aligned to your delivery process",
    ],
    recommendedServices: [
      { label: "DevOps & CI/CD Automation", href: "/services#devops-cicd-automation" },
      { label: "Kubernetes & GitOps", href: "/services#kubernetes-gitops" },
      { label: "Cloud Infrastructure", href: "/services#cloud-infrastructure" },
    ],
  },
  {
    slug: "agencies",
    name: "Development Agencies",
    audience: "For agencies managing infrastructure across client projects",
    summary:
      "Agencies need dependable deployment and operations processes across multiple client projects. TheOpsLabs provides scoped technical support to standardize environments and reduce operational friction.",
    challenges: [
      "Client project deployment and hosting operations reliability",
      "Inconsistent environments across projects and teams",
      "Limited in-house operations capacity for multiple clients",
      "Manual handoffs and unclear maintenance responsibilities",
    ],
    helps: [
      "Managed deployment pipelines for consistent project delivery",
      "Standardized environment setup and operational practices",
      "Monitoring and maintenance support with clear scope",
      "Technical documentation and handover-friendly workflows",
    ],
    recommendedServices: [
      { label: "Infrastructure Management", href: "/services#infrastructure-management" },
      { label: "DevOps & CI/CD Automation", href: "/services#devops-cicd-automation" },
      { label: "Monitoring & Observability", href: "/services#monitoring-observability" },
    ],
  },
];
