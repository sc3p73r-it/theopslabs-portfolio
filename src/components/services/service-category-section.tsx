import { Activity, ArrowRight, Bot, CheckCircle2, Cloud, Server, Ship, Workflow } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import type { ServiceDetail } from "@/types";

const icons = {
  server: Server,
  cloud: Cloud,
  workflow: Workflow,
  ship: Ship,
  activity: Activity,
  bot: Bot,
} as const;

type Props = {
  service: ServiceDetail;
  index: number;
};

export function ServiceCategorySection({ service, index }: Props) {
  const Icon = icons[service.icon];
  const tone = index % 2 === 0 ? "bg-white" : "bg-slate-50";

  return (
    <section id={service.slug} className={`scroll-mt-24 border-b border-slate-200 py-16 sm:py-20 ${tone}`}>
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <div className="inline-flex rounded-xl bg-[#1685e8]/10 p-3 text-[#1685e8]">
              <Icon size={28} aria-hidden="true" />
            </div>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#1685e8]">
              Service Category
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#101c2d] sm:text-4xl">
              {service.name}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">{service.overview}</p>
            <p className="mt-4 text-base leading-8 text-slate-600">{service.description}</p>
            <div className="mt-8">
              <LinkButton href={`/contact?service=${service.slug}`} variant="primary">
                Talk to an Engineer
                <ArrowRight size={18} aria-hidden="true" />
              </LinkButton>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-semibold text-[#101c2d]">Business Challenges</h3>
              <ul className="mt-4 space-y-3">
                {service.challenges.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6736dc]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-semibold text-[#101c2d]">Proposed Solutions</h3>
              <ul className="mt-4 space-y-3">
                {service.solutions.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
                    <CheckCircle2 className="mt-1 shrink-0 text-[#28c8e8]" size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-[#101c2d] p-6 text-white">
            <h3 className="text-base font-semibold">Key Capabilities</h3>
            <ul className="mt-4 space-y-2">
              {service.capabilities.map((item) => (
                <li key={item} className="text-sm leading-7 text-slate-200">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-semibold text-[#101c2d]">Technologies</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.technologies.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-5 text-xs leading-6 text-slate-500">
              Technologies listed reflect implementation experience and tooling; no official vendor partnership is implied.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-semibold text-[#101c2d]">Business Benefits</h3>
            <ul className="mt-4 space-y-3">
              {service.benefits.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
                  <CheckCircle2 className="mt-1 shrink-0 text-[#1685e8]" size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
