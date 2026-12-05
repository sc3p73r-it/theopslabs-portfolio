import { ArrowRight, Building2, CheckCircle2, Code2, Rocket, Users } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import type { SolutionDetail } from "@/types";

const icons = {
  startups: Rocket,
  smes: Building2,
  "software-houses": Code2,
  agencies: Users,
} as const;

type Props = {
  segment: SolutionDetail;
  index: number;
};

export function SolutionSegmentSection({ segment, index }: Props) {
  const Icon = icons[segment.slug as keyof typeof icons] ?? Building2;
  const tone = index % 2 === 0 ? "bg-white" : "bg-slate-50";

  return (
    <section id={segment.slug} className={`scroll-mt-24 border-b border-slate-200 py-16 sm:py-20 ${tone}`}>
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <div className="inline-flex rounded-xl bg-[#6736dc]/10 p-3 text-[#6736dc]">
              <Icon size={28} aria-hidden="true" />
            </div>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#1685e8]">
              Solution
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#101c2d] sm:text-4xl">
              {segment.name}
            </h2>
            <p className="mt-3 text-base font-medium text-slate-700">{segment.audience}</p>
            <p className="mt-5 text-base leading-8 text-slate-600">{segment.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href={`/contact?solution=${segment.slug}`} variant="primary">
                Talk to an Engineer
                <ArrowRight size={18} aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/pricing" variant="ghost">
                View Pricing
              </LinkButton>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-semibold text-[#101c2d]">Common Challenges</h3>
              <ul className="mt-4 space-y-3">
                {segment.challenges.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6736dc]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-semibold text-[#101c2d]">How TheOpsLabs Helps</h3>
              <ul className="mt-4 space-y-3">
                {segment.helps.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
                    <CheckCircle2 className="mt-1 shrink-0 text-[#28c8e8]" size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-[#101c2d] p-6 text-white">
          <h3 className="text-base font-semibold">Recommended Services</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {segment.recommendedServices.map((service) => (
              <a
                key={service.href}
                href={service.href}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 hover:bg-white/10"
              >
                {service.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
