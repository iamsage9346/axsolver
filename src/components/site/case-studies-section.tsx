import { GlassCard } from "@/components/ui/glass-card";
import { CountUp } from "@/components/ui/count-up";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

const CASES = [
  {
    client: "WellCare AI",
    project: "의료 상담 챗봇",
    metricTarget: 50,
    metricSuffix: "+",
    metricLabel: "실사용 의사",
    description:
      "의사 본인의 데이터와 의료 가이드라인을 근거로 답하고, 반복 상담·문서 업무를 자동화합니다.",
  },
  {
    client: "LINKB",
    project: "실시간 다국어 통역",
    metricTarget: 10,
    metricSuffix: "+",
    metricLabel: "지원 언어",
    description:
      "화상 상담 음성을 실시간으로 인식·번역합니다. 외부 서비스를 대체하는 자체 엔진을 구축 중입니다.",
  },
];

export function CaseStudiesSection() {
  return (
    <section id="cases" className="py-20">
      <Container className="flex flex-col items-center gap-14">
        <SectionHeading
          eyebrow="Case Studies"
          title="SOLVER와 함께한 결과"
          subtitle="실제 서비스에 적용되어 지금도 운영되고 있는 사례입니다."
        />

        <div className="grid w-full gap-6 sm:grid-cols-2">
          {CASES.map((item) => (
            <GlassCard key={item.client} className="flex flex-col gap-5 p-8">
              <div>
                <p className="text-xs text-fg-subtle">{item.project}</p>
                <h3 className="mt-2 text-lg font-medium text-fg">{item.client}</h3>
              </div>
              <div>
                <p className="text-3xl font-semibold text-fg">
                  <CountUp target={item.metricTarget} suffix={item.metricSuffix} />
                </p>
                <p className="mt-1 text-xs text-fg-muted">{item.metricLabel}</p>
              </div>
              <p className="text-sm leading-relaxed text-fg-muted">{item.description}</p>
            </GlassCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
