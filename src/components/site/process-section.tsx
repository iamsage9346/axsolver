import { GlassCard } from "@/components/ui/glass-card";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

const STEPS = [
  {
    step: "Step 01",
    title: "진단",
    description: "현재 업무 프로세스를 들여다보고 AI가 실질적으로 도움이 될 지점을 찾아냅니다.",
  },
  {
    step: "Step 02",
    title: "AI Agent 개발",
    description: "찾아낸 지점에 맞춰 실제 업무에 바로 투입할 수 있는 AI 에이전트를 설계하고 구축합니다.",
  },
  {
    step: "Step 03",
    title: "성과 측정",
    description: "도입 이후에도 지표를 추적하며 성과를 확인하고, 필요하면 다시 개선합니다.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="bg-tone-a py-20">
      <Container className="flex flex-col items-center gap-14">
        <SectionHeading
          eyebrow="How we work"
          title="세 단계로 진행합니다"
          subtitle="진단 없이 바로 개발하지 않습니다. 순서대로, 근거를 가지고 진행합니다."
        />

        <div className="grid w-full gap-6 sm:grid-cols-3">
          {STEPS.map((item, index) => (
            <GlassCard key={item.step} strong={index === 1} className="flex flex-col gap-4 p-8">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle">
                {item.step}
              </span>
              <h3 className="text-xl font-semibold text-fg">{item.title}</h3>
              <p className="text-sm leading-relaxed text-fg-muted">{item.description}</p>
            </GlassCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
