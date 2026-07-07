import { GlassCard } from "@/components/ui/glass-card";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { InquiryForm } from "@/components/site/inquiry-form";

export function ContactSection() {
  return (
    <section className="py-20">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Contact"
          title="영업 문의"
          subtitle="어떤 업무에 AI를 도입하고 싶으신지 간단히 남겨주시면, 담당자가 확인 후 빠르게 연락드립니다."
        />

        <GlassCard strong className="w-full max-w-xl p-8 sm:p-10">
          <InquiryForm />
        </GlassCard>
      </Container>
    </section>
  );
}
