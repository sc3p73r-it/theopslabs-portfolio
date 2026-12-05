import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/link-button";
import { siteConfig } from "@/config/site";

const highlights = [
  "Managed DevOps & Cloud Services",
  "Infrastructure Automation & CI/CD",
  "Monitoring, Security, and Reliability",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#101c2d] text-white">
      <div className="surface-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#1685e8]/20 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#6736dc]/20 blur-3xl" aria-hidden="true" />
      <Container className="relative grid gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200">
            DevOps & Cloud Managed Services for Myanmar Businesses
          </p>
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Build. Deploy. Scale.
            <span className="brand-gradient-text block">We Manage Your Infrastructure.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {siteConfig.description}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <LinkButton href={siteConfig.cta.primaryHref} variant="primary">
              {siteConfig.cta.primaryLabel}
              <ArrowRight size={18} aria-hidden="true" />
            </LinkButton>
            <LinkButton href={siteConfig.cta.secondaryHref} variant="secondary">
              {siteConfig.cta.secondaryLabel}
            </LinkButton>
          </div>
          <ul className="mt-10 grid gap-3 text-sm text-slate-200 sm:grid-cols-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#28c8e8]" size={18} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8ec8ff]">
            Engineering Focus
          </p>
          <h2 className="mt-4 text-2xl font-semibold text-white">
            Reliable operations for modern systems.
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            From Linux servers and cloud infrastructure to CI/CD, Kubernetes, and
            observability—TheOpsLabs helps teams operate with confidence.
          </p>
          <div className="mt-6 grid gap-3">
            {[
              "Infrastructure setup and hardening",
              "Automated deployment workflows",
              "Monitoring, alerts, and maintenance",
            ].map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-[#16263a] px-4 py-3 text-sm text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
