import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { ServiceCategorySection } from "@/components/services/service-category-section";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore TheOpsLabs managed DevOps, cloud infrastructure, CI/CD, Kubernetes, monitoring, and automation services.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-[#101c2d] py-20 text-white sm:py-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8ec8ff]">
            Our Services
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            Managed DevOps and cloud services for reliable operations.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            TheOpsLabs helps businesses build, automate, secure, and operate modern
            infrastructure with practical engineering and transparent service scope.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {services.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 hover:bg-white/10"
              >
                {service.name}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {services.map((service, index) => (
        <ServiceCategorySection key={service.slug} service={service} index={index} />
      ))}

      <FinalCtaSection />
    </>
  );
}
