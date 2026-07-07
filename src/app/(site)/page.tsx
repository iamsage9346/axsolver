import { Hero } from "@/components/site/hero";
import { ProblemSection } from "@/components/site/problem-section";
import { ServicesSection } from "@/components/site/services-section";
import { ProcessSection } from "@/components/site/process-section";
import { CaseStudiesSection } from "@/components/site/case-studies-section";
import { FinalCtaSection } from "@/components/site/final-cta-section";
import { Reveal } from "@/components/ui/reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal>
        <ProblemSection />
      </Reveal>
      <Reveal>
        <ServicesSection />
      </Reveal>
      <Reveal>
        <ProcessSection />
      </Reveal>
      <Reveal>
        <CaseStudiesSection />
      </Reveal>
      <Reveal>
        <FinalCtaSection />
      </Reveal>
    </>
  );
}
