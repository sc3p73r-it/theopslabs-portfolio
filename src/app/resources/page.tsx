import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { ResourcesList } from "@/components/resources/resources-list";
import { getAllResources, resourceCategories } from "@/content/resources";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Practical DevOps, cloud, Linux, Kubernetes, CI/CD, and automation guides from TheOpsLabs.",
};

export default function ResourcesPage() {
  const posts = getAllResources();

  return (
    <>
      <section className="bg-[#101c2d] py-20 text-white sm:py-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8ec8ff]">
            Resources
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl">
            Practical knowledge for modern infrastructure and DevOps teams.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Editorial guides and how-to articles on DevOps, cloud, Linux, Kubernetes, CI/CD, GitOps,
            monitoring, and practical automation. Content is written for learning and planning.
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1685e8]">Knowledge Hub</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101c2d]">Browse by topic</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              These are editorial sample articles published to share practical guidance. They are not client case studies.
            </p>
          </div>
          <div className="mt-10">
            <ResourcesList posts={posts} categories={resourceCategories} />
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
