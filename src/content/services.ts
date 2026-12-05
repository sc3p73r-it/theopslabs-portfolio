import type { ServiceDetail } from "@/types";

export const services: ServiceDetail[] = [
  {
    slug: "infrastructure-management",
    name: "Infrastructure Management",
    icon: "server",
    description:
      "Linux server administration, hardening, backups, and reliable day-to-day operations.",
    overview:
      "We manage and maintain Linux-based infrastructure so your systems stay stable, secure, and ready for business workloads.",
    challenges: [
      "Unmanaged or inconsistently configured Linux servers",
      "Security patching and hardening gaps",
      "Backup and recovery uncertainty",
      "Limited in-house system administration capacity",
    ],
    solutions: [
      "Structured server administration and maintenance routines",
      "Security-focused configuration and update coordination",
      "Backup planning and recovery readiness checks",
      "Clear documentation and operational support",
    ],
    capabilities: [
      "Linux Server Administration",
      "Ubuntu / RHEL operations",
      "Nginx / Apache management",
      "DNS and SSL configuration",
      "Server hardening",
      "Backup and recovery setup",
      "Server maintenance",
      "VPS management",
    ],
    technologies: ["Linux", "Ubuntu", "RHEL", "Nginx", "Apache", "DNS", "SSL/TLS"],
    benefits: [
      "Improved server reliability",
      "Reduced operational risk",
      "Better security posture",
      "More predictable maintenance",
    ],
  },
  {
    slug: "cloud-infrastructure",
    name: "Cloud Infrastructure",
    icon: "cloud",
    description:
      "AWS infrastructure design, management, IaC, and cost-aware cloud operations.",
    overview:
      "We help businesses design, operate, and improve cloud environments with practical architecture, automation, and cost awareness.",
    challenges: [
      "Complex cloud setup and networking decisions",
      "Manual infrastructure changes that are hard to track",
      "Security and access control concerns",
      "Unpredictable cloud costs",
    ],
    solutions: [
      "Well-structured cloud environment management",
      "Infrastructure as Code for repeatable changes",
      "IAM and network configuration aligned to least privilege",
      "Cost visibility and optimization recommendations",
    ],
    capabilities: [
      "AWS infrastructure management",
      "EC2 / RDS / S3 operations",
      "VPC and networking",
      "Application Load Balancer setup",
      "IAM and security configuration",
      "Terraform and Infrastructure as Code",
      "Cloud cost optimization",
      "Cloud migration support",
    ],
    technologies: ["AWS", "EC2", "RDS", "S3", "VPC", "ALB", "IAM", "Terraform"],
    benefits: [
      "Scalable infrastructure foundation",
      "Safer, repeatable changes",
      "Improved cloud security controls",
      "Better cost control",
    ],
  },
  {
    slug: "devops-cicd-automation",
    name: "DevOps & CI/CD Automation",
    icon: "workflow",
    description:
      "Automated build, test, and deployment pipelines that reduce manual release risk.",
    overview:
      "We implement CI/CD workflows that help teams ship faster with fewer manual steps and clearer release processes.",
    challenges: [
      "Manual deployments and inconsistent releases",
      "Slow feedback from build and delivery workflows",
      "Risky production changes without rollback plans",
      "Pipeline maintenance overhead for small teams",
    ],
    solutions: [
      "Automated CI/CD pipelines tailored to your workflow",
      "Containerized build and deployment processes",
      "Release strategies with rollback planning",
      "Ongoing pipeline maintenance and improvements",
    ],
    capabilities: [
      "GitHub Actions workflows",
      "GitLab CI/CD pipelines",
      "Docker-based delivery",
      "Automated deployment",
      "AWS ECR integration",
      "Deployment strategies",
      "Rollback automation",
      "Release management",
    ],
    technologies: ["GitHub Actions", "GitLab CI/CD", "Docker", "AWS ECR", "Linux"],
    benefits: [
      "Faster and safer releases",
      "Reduced manual deployment effort",
      "More consistent delivery process",
      "Improved developer productivity",
    ],
  },
  {
    slug: "kubernetes-gitops",
    name: "Kubernetes & GitOps",
    icon: "ship",
    description:
      "Kubernetes setup, GitOps delivery, and operational support for scalable workloads.",
    overview:
      "We help teams adopt and operate Kubernetes with practical GitOps workflows for controlled, auditable deployments.",
    challenges: [
      "Kubernetes complexity and operational overhead",
      "Inconsistent application deployment processes",
      "Configuration drift across environments",
      "Cluster maintenance and upgrade concerns",
    ],
    solutions: [
      "Kubernetes cluster setup and configuration",
      "GitOps-based deployment workflows",
      "Standardized manifests and release practices",
      "Operational support for maintenance and upgrades",
    ],
    capabilities: [
      "Kubernetes cluster setup",
      "Amazon EKS operations",
      "kubeadm-based clusters",
      "Helm chart management",
      "Kustomize workflows",
      "ArgoCD GitOps architecture",
      "Cluster maintenance",
      "Kubernetes upgrade planning",
    ],
    technologies: ["Kubernetes", "Amazon EKS", "kubeadm", "Helm", "Kustomize", "ArgoCD"],
    benefits: [
      "More consistent deployments",
      "Improved operational control",
      "Scalable application platform",
      "Clearer change management",
    ],
  },
  {
    slug: "monitoring-observability",
    name: "Monitoring & Observability",
    icon: "activity",
    description:
      "Metrics, logs, alerts, and dashboards that make infrastructure health visible.",
    overview:
      "We implement monitoring and observability practices that help you detect issues early and understand system behavior.",
    challenges: [
      "Limited visibility into infrastructure health",
      "Slow incident detection and response",
      "Logs and metrics scattered across systems",
      "No clear alerting or performance baseline",
    ],
    solutions: [
      "Centralized metrics, logs, and dashboards",
      "Actionable alerting for important signals",
      "Health and performance monitoring setup",
      "Operational visibility aligned to your services",
    ],
    capabilities: [
      "Prometheus monitoring",
      "Grafana dashboards",
      "Zabbix monitoring",
      "Loki centralized logging",
      "Alert management",
      "Infrastructure health monitoring",
      "Performance monitoring",
    ],
    technologies: ["Prometheus", "Grafana", "Zabbix", "Loki", "Alertmanager"],
    benefits: [
      "Faster issue detection",
      "Better operational visibility",
      "Informed performance decisions",
      "Reduced downtime risk",
    ],
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    icon: "bot",
    description:
      "Practical AI integrations and workflow automation for business and DevOps operations.",
    overview:
      "We build practical AI and automation solutions that streamline workflows and reduce repetitive operational work.",
    challenges: [
      "Manual repetitive business or operations tasks",
      "Disconnected tools and workflow bottlenecks",
      "Slow internal support or information access",
      "Unclear where AI can provide practical value",
    ],
    solutions: [
      "AI integrations designed around real workflows",
      "Automation for routine operational and business tasks",
      "Internal tools and chatbot support where useful",
      "Practical implementation with clear scope",
    ],
    capabilities: [
      "AI API integration",
      "Business chatbots",
      "Workflow automation",
      "Internal business tools",
      "AI-powered support solutions",
      "DevOps workflow automation",
    ],
    technologies: ["AI APIs", "Automation workflows", "Chatbots", "Internal tools"],
    benefits: [
      "Reduced repetitive work",
      "Faster internal workflows",
      "Improved support efficiency",
      "Practical automation value",
    ],
  },
];
