import { BadgeDollarSign, BookOpen, Cpu, Headset, Lock, Workflow } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { valueProps } from "@/content/home";

const icons = {
  cpu: Cpu,
  workflow: Workflow,
  lock: Lock,
  headset: Headset,
  "badge-dollar": BadgeDollarSign,
  "book-open": BookOpen,
} as const;

export function WhyChooseSection() {
  return (
    <Section tone="light">
      <SectionHeading
        eyebrow="Why TheOpsLabs"
        title="A practical partner for infrastructure reliability"
        description="We focus on clear engineering, secure operations, and maintainable systems your business can trust."
        align="center"
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {valueProps.map((item) => {
          const Icon = icons[item.icon as keyof typeof icons] ?? Cpu;
          return (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="inline-flex rounded-xl bg-[#101c2d] p-3 text-[#28c8e8]">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#101c2d]">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
