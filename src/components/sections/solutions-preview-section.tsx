import Link from "next/link";
import { ArrowRight, Building2, Code2, Rocket } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { solutionSegments } from "@/content/home";

const icons = {
  startups: Rocket,
  smes: Building2,
  "software-houses": Code2,
} as const;

export function SolutionsPreviewSection() {
  return (
    <Section tone="muted">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Solutions"
          title="Built for the teams we serve"
          description="Practical DevOps and cloud support tailored to startups, SMEs, and software development companies."
        />
        <Link href="/solutions" className="inline-flex items-center gap-2 text-sm font-semibold text-[#1685e8] hover:text-[#6736dc]">
          View all solutions
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {solutionSegments.map((segment) => {
          const Icon = icons[segment.slug as keyof typeof icons] ?? Building2;
          return (
            <div key={segment.slug} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="inline-flex rounded-xl bg-[#6736dc]/10 p-3 text-[#6736dc]">
                <Icon size={24} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-[#101c2d]">{segment.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{segment.audience}</p>
              <ul className="mt-5 space-y-3">
                {segment.challenges.map((challenge) => (
                  <li key={challenge} className="flex gap-3 text-sm leading-7 text-slate-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#28c8e8]" aria-hidden="true" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
              <Link href={segment.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1685e8]">
                See solution
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
