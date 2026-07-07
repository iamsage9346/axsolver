import { GlassCard } from "@/components/ui/glass-card";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

const PAIN_POINTS = [
  {
    title: "AI, 뭐부터 시작해야 할지 모르겠다",
    description: "도입 사례는 많은데 우리 회사 업무에 맞는 방식이 무엇인지 판단하기 어렵습니다.",
  },
  {
    title: "전담 인력을 새로 뽑기는 부담스럽다",
    description: "AI 담당자를 채용하거나 팀을 꾸리기엔 예산과 시간이 부족합니다.",
  },
  {
    title: "만들어 놓고 방치되는 게 걱정된다",
    description: "도입 후 운영·개선까지 챙겨줄 곳이 없으면 결국 안 쓰는 도구가 됩니다.",
  },
];

export function ProblemSection() {
  return (
    <section className="bg-tone-a py-20">
      <Container className="flex flex-col items-center gap-14">
        <SectionHeading
          eyebrow="Why SOLVER"
          title="AI 도입, 고민만 하다 끝나지 않도록"
          subtitle="많은 회사가 AI 도입을 원하지만 시작하지 못합니다. SOLVER는 진단부터 구축, 운영까지 하나의 팀으로 끝까지 함께합니다."
        />

        <div className="grid w-full gap-6 sm:grid-cols-3">
          {PAIN_POINTS.map((point) => (
            <GlassCard key={point.title} className="flex flex-col gap-3 p-7">
              <h3 className="text-lg font-medium text-fg">{point.title}</h3>
              <p className="text-sm leading-relaxed text-fg-muted">{point.description}</p>
            </GlassCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
