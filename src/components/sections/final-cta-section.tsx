import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/link-button";

export function FinalCtaSection() {
  return (
    <section className="bg-[#101c2d] py-16 text-white sm:py-20">
      <Container className="rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(22,133,232,0.18),rgba(103,54,220,0.18))] px-6 py-10 sm:px-10 sm:py-14">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8ec8ff]">
            Ready to get started?
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s Build Reliable Infrastructure Together.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
            Talk with TheOpsLabs about your infrastructure, deployment, and operations needs.
            Get a practical plan tailored to your business.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <LinkButton href="/contact" variant="primary">
              Talk to an Engineer
              <ArrowRight size={18} aria-hidden="true" />
            </LinkButton>
            <LinkButton href="/pricing" variant="secondary">
              View Pricing
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
