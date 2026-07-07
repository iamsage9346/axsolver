import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { ClassCurriculumSection } from "@/components/site/class-curriculum-section";
import { CtaBanner } from "@/components/site/cta-banner";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "AI 강습 | SOLVER",
  description: "4주면, 비개발자도 AI로 결과물을 만듭니다.",
};

export default function ClassPage() {
  return (
    <>
      <PageHero
        eyebrow="AI 강습"
        title="4주면, 비개발자도 AI로 결과물을 만듭니다"
        subtitle="개념부터 업무 자동화·콘텐츠·운영까지 — 매주 손에 남는 결과물 중심으로 배웁니다. 현장·직군에 맞춰 커리큘럼을 조정해 드리니, 자세한 내용은 편하게 문의 주세요."
      />
      <Reveal>
        <ClassCurriculumSection />
      </Reveal>
      <Reveal>
        <CtaBanner
          title="우리 팀에 맞는 강습이 궁금하다면"
          subtitle="일정, 인원, 커리큘럼까지 — 문의 주시면 맞춰서 안내해드립니다."
          buttonLabel="강의 문의하기"
          href="/contact"
        />
      </Reveal>
    </>
  );
}
