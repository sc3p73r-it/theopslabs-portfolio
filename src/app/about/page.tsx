import type { Metadata } from "next";
import { AboutContentSections } from "@/components/about/about-content-sections";
import { FinalCtaSection } from "@/components/sections/final-cta-section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about TheOpsLabs — our mission, vision, values, and practical engineering approach to DevOps and cloud managed services.",
};

export default function AboutPage() {
  return (
    <>
      <AboutContentSections />
      <FinalCtaSection />
    </>
  );
}
