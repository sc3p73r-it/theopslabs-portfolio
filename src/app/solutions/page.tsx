import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { SolutionSegmentSection } from "@/components/solutions/solution-segment-section";
import { solutionDetails } from "@/content/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "DevOps and cloud solutions for startups, SMEs, software houses, and development agencies in Myanmar.",
};

export default function SolutionsPage() {
  return (
    <>
      <section className="bg-[#101c2d] py-20 text-white sm:py-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8ec8ff]">
            Solutions
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            Practical DevOps solutions for the teams you build with.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Whether you are a startup, SME, software house, or development agency,
            TheOpsLabs helps you solve infrastructure and delivery challenges with
            reliable, scoped engineering support.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {solutionDetails.map((segment) => (
              <a
                key={segment.slug}
                href={`#${segment.slug}`}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 hover:bg-white/10"
              >
                {segment.name}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {solutionDetails.map((segment, index) => (
        <SolutionSegmentSection key={segment.slug} segment={segment} index={index} />
      ))}

      <FinalCtaSection />
    </>
  );
}
