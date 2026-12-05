import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/content/home";

export function ProcessSection() {
  return (
    <Section tone="light">
      <SectionHeading
        eyebrow="How We Work"
        title="A clear process from discovery to operations"
        description="We use a structured engineering workflow to deliver reliable infrastructure and keep it running well."
        align="center"
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
        {processSteps.map((item) => (
          <div key={item.step} className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-bold tracking-[0.2em] text-[#1685e8]">{item.step}</p>
            <h3 className="mt-4 text-lg font-semibold text-[#101c2d]">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
