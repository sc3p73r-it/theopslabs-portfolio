import Link from "next/link";
import { Activity, Bot, Cloud, Server, Ship, Workflow, ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { serviceCategories } from "@/content/home";

const icons = {
  server: Server,
  cloud: Cloud,
  workflow: Workflow,
  ship: Ship,
  activity: Activity,
  bot: Bot,
} as const;

export function ServicesOverviewSection() {
  return (
    <Section tone="muted">
      <SectionHeading
        eyebrow="Services"
        title="DevOps and cloud services built for real operations"
        description="From infrastructure management to automation and observability, TheOpsLabs provides practical services that help teams ship and operate reliably."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {serviceCategories.map((service) => {
          const Icon = icons[service.icon];
          return (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#1685e8]/40 hover:shadow-md"
            >
              <div className="inline-flex rounded-xl bg-[#1685e8]/10 p-3 text-[#1685e8]">
                <Icon size={24} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-[#101c2d]">{service.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#1685e8]">
                Learn more
                <ArrowRight size={16} aria-hidden="true" className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
