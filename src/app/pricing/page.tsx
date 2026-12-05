import type { Metadata } from "next";
import { CheckCircle2, Info } from "lucide-react";
import { Container } from "@/components/layout/container";
import { PricingCard } from "@/components/pricing/pricing-card";
import { PricingFaq } from "@/components/pricing/pricing-faq";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { pricingExclusions, pricingFaqs, pricingNotes, pricingPlans } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent, indicative managed DevOps and cloud service packages from TheOpsLabs. Request a custom quote for your environment.",
};

export default function PricingPage() {
  return (
    <>
      <section className="bg-[#101c2d] py-20 text-white sm:py-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8ec8ff]">
            Pricing
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            Transparent packages for managed infrastructure services.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Choose a starting package that fits your operations. Every plan includes a
            clearly defined scope, and we can tailor a custom quotation for your needs.
          </p>
        </Container>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.slug} plan={plan} />
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
            <div className="flex gap-3">
              <Info className="mt-0.5 shrink-0 text-[#1685e8]" size={20} aria-hidden="true" />
              <div>
                <h2 className="text-base font-semibold text-[#101c2d]">Pricing notes</h2>
                <ul className="mt-3 space-y-2">
                  {pricingNotes.map((note) => (
                    <li key={note} className="text-sm leading-7 text-slate-700">
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Scope"
                title="What is not included"
                description="Clear boundaries help avoid surprises. The following items are outside standard package pricing unless explicitly agreed in writing."
              />
              <ul className="mt-8 space-y-4">
                {pricingExclusions.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-slate-600">
                    <CheckCircle2 className="mt-1 shrink-0 text-[#6736dc]" size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading
                eyebrow="FAQ"
                title="Common pricing questions"
                description="Answers to common questions about scope, support, and quotations."
              />
              <div className="mt-8">
                <PricingFaq items={pricingFaqs} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-14">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#101c2d]">Need a custom plan?</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Tell us about your environment and we&apos;ll provide a scoped quotation, including MMK quotation on request.
            </p>
          </div>
          <a
            href="/contact?type=quote"
            className="brand-gradient inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold text-white hover:brightness-110"
          >
            Request a Quote
          </a>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
