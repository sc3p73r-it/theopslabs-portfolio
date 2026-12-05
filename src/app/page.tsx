import { FeaturedResourcesSection } from "@/components/sections/featured-resources-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesOverviewSection } from "@/components/sections/services-overview-section";
import { SolutionsPreviewSection } from "@/components/sections/solutions-preview-section";
import { TechStackSection } from "@/components/sections/tech-stack-section";
import { WhyChooseSection } from "@/components/sections/why-choose-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechStackSection />
      <ServicesOverviewSection />
      <WhyChooseSection />
      <SolutionsPreviewSection />
      <ProcessSection />
      <FeaturedResourcesSection />
      <FinalCtaSection />
    </>
  );
}
