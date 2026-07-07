import { GlassCard } from "@/components/ui/glass-card";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

const WEEKS = [
  {
    week: "WEEK 01",
    title: "AI 이해 + 첫 결과물 만들기",
    summary:
      "AI가 어떻게 작동하는지 감을 잡고, 그 자리에서 발표자료와 문서를 직접 만들어봅니다.",
    items: [
      "AI 작동 원리와 프롬프트 기본기",
      "나만의 AI 작업환경 세팅",
      "발표자료·문서, AI로 직접 제작",
    ],
  },
  {
    week: "WEEK 02",
    title: "회사 지식 정리 + 반복 업무 자동화",
    summary:
      "우리 팀의 정보를 AI가 참고할 수 있게 정리하고, 회의록 작성이나 파일 정리 같은 반복 업무를 AI에게 맡겨봅니다.",
    items: [
      "우리 팀 지식베이스 구축 (Notion)",
      "회의록 자동 작성 (음성 → 텍스트 → 요약)",
      "파일 정리·급여 계산 등 반복 업무 위임 (Cowork)",
    ],
  },
  {
    week: "WEEK 03",
    title: "흩어진 업무, AI로 하나로 연결하기",
    summary:
      "메일·일정·문서·검색을 AI와 연결해서, 우리 현장에 맞는 자동화 시나리오를 직접 설계합니다.",
    items: [
      "메일·캘린더·노션·드라이브·웹검색 5대 커넥터 연결",
      "우리 회사 맞춤 자동화 시나리오 설계",
      "실무에 바로 쓸 수 있는 워크플로우 구축 (MCP)",
    ],
  },
  {
    week: "WEEK 04",
    title: "나만의 AI 도구 + AI 시대 마케팅",
    summary:
      "코드를 몰라도 나만의 업무 도구를 만들고, AI 검색·추천에 우리 서비스가 잘 노출되도록 준비합니다.",
    items: [
      "Claude Code·Skill로 로컬 업무 도구 제작",
      "나만의 대시보드 만들기",
      "AI 검색 노출(GEO) 및 콘텐츠 파이프라인 구축",
    ],
  },
];

export function ClassCurriculumSection() {
  return (
    <section className="py-20">
      <Container className="flex flex-col items-center gap-14">
        <SectionHeading eyebrow="Curriculum" title="4주 커리큘럼 한눈에" />

        <div className="grid w-full gap-8 sm:grid-cols-2">
          {WEEKS.map((week) => (
            <GlassCard key={week.week} className="flex flex-col gap-4 p-8">
              <div>
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle">
                  {week.week}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-fg">{week.title}</h3>
              </div>

              <p className="text-sm font-medium leading-relaxed text-fg">{week.summary}</p>

              <ul className="flex flex-col gap-2">
                {week.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-fg-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-subtle" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>

        <p className="w-full max-w-3xl border-t border-glass-border pt-8 text-center text-sm text-fg-muted">
          4주 · 주 1회 · 회당 2시간 · 실습 중심 · 비개발자 환영 — 매주 눈에 보이는 결과물을 가져갑니다
        </p>
      </Container>
    </section>
  );
}
