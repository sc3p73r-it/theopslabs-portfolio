import { CheckCircle2, Eye, ShieldCheck, Target } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutContent } from "@/content/about";

export function AboutContentSections() {
  return (
    <>
      <section className="bg-[#101c2d] py-20 text-white sm:py-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8ec8ff]">
            {aboutContent.intro.eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            {aboutContent.intro.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            {aboutContent.intro.description}
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
              <div className="inline-flex rounded-xl bg-[#1685e8]/10 p-3 text-[#1685e8]">
                <Target size={24} aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#101c2d]">{aboutContent.mission.title}</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">{aboutContent.mission.description}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
              <div className="inline-flex rounded-xl bg-[#6736dc]/10 p-3 text-[#6736dc]">
                <Eye size={24} aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#101c2d]">{aboutContent.vision.title}</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">{aboutContent.vision.description}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Core Values"
            title="The principles behind how we work"
            description="Our values guide every engagement, from architecture decisions to day-to-day operations."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {aboutContent.values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-[#101c2d]">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Engineering Principles"
                title="How we approach infrastructure and delivery"
                description="We apply practical engineering discipline to build systems that are reliable, secure, and easy to operate."
              />
              <div className="mt-8 space-y-5">
                {aboutContent.principles.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <ShieldCheck className="mt-1 shrink-0 text-[#1685e8]" size={20} aria-hidden="true" />
                    <div>
                      <h3 className="text-base font-semibold text-[#101c2d]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-7 text-slate-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Technical Expertise"
                title="Capabilities across the DevOps lifecycle"
                description="Our work spans infrastructure, cloud, delivery automation, and operations."
              />
              <ul className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                {aboutContent.expertise.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-slate-700">
                    <CheckCircle2 className="mt-1 shrink-0 text-[#28c8e8]" size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-6 text-slate-500">
                Technologies and platforms listed reflect areas of hands-on work. No official vendor partnership is implied.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#101c2d] py-16 text-white sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8ec8ff]">Why TheOpsLabs</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{aboutContent.why.title}</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">{aboutContent.why.description}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <ul className="space-y-4">
                {aboutContent.why.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-7 text-slate-200">
                    <CheckCircle2 className="mt-1 shrink-0 text-[#28c8e8]" size={16} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
