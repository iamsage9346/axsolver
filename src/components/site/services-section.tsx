import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceCard, type Service } from "@/components/site/service-card";

const SERVICES: Service[] = [
  {
    number: "01",
    title: "AI 상담 챗봇",
    summary:
      "회사 문서와 매뉴얼을 근거로 답하는 상담 챗봇, 반복 업무를 대신 처리하는 AI를 만듭니다.",
    tags: ["상담 챗봇", "업무 자동화", "근거 기반 답변"],
    detail:
      "회사 안에 쌓인 문서·매뉴얼·상담 기록을 AI가 대신 읽어 둡니다. 고객이나 직원이 무언가 물어보면 그 내용을 근거로 정확하게 답해 주고, 출처가 된 문서도 함께 보여줍니다. 자료 찾기·정리·1차 응대처럼 사람이 반복하던 일을 대신 처리해, 진짜 중요한 일에 쓸 시간을 돌려드립니다.",
  },
  {
    number: "02",
    title: "실시간 음성 통역",
    summary:
      "말하는 즉시 알아듣고 번역해 화면에 보여주는 다국어 통역. 통역사 없이 외국인 고객을 응대합니다.",
    tags: ["실시간 음성", "다국어", "자체 엔진"],
    detail:
      "외국어 상담이 필요할 때, 말하는 즉시 알아듣고 번역해 화면에 글로 보여 줍니다. 통역사가 없어도 외국인 고객을 실시간으로 응대할 수 있습니다. 번역 엔진을 직접 만들어 쓰기 때문에 외부 서비스에 비해 비용도 아낄 수 있고, 민감한 개인정보는 가린 채로 국내에서 처리합니다.",
  },
  {
    number: "03",
    title: "검색노출 SEO GEO 마케팅",
    summary:
      "검색에서 더 잘 보이도록 콘텐츠를 관리하고, 실제 방문과 문의가 늘어나는 곳에 집중합니다.",
    tags: ["검색 노출", "콘텐츠", "전환 최적화"],
    detail:
      "네이버·구글 같은 검색에서 우리 회사가 더 잘 보이도록 콘텐츠와 키워드를 관리합니다. 광고비를 무작정 쓰는 대신, 어떤 글과 채널에서 실제로 방문·문의가 늘어나는지 데이터를 보고 효과가 좋은 쪽에 집중합니다.",
  },
  {
    number: "04",
    title: "사내 시스템 · 홈페이지",
    summary:
      "지표 관리 화면, 예약 시스템, 홈페이지 등 현장에 필요한 프로그램을 직접 만들어 드립니다.",
    tags: ["지표 관리", "예약 시스템", "홈페이지"],
    detail:
      "매출·재고 같은 지표를 한눈에 보는 관리 화면, 고객 예약 시스템, 회사 홈페이지처럼 현장에서 매일 쓰는 프로그램을 필요에 맞게 직접 만들어 드립니다. 이미 쓰고 계신 시스템과 연결하는 작업도 함께 진행합니다.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20">
      <Container className="flex flex-col items-center gap-14">
        <SectionHeading
          eyebrow="Services"
          title="필요한 만큼, 필요한 곳에"
          subtitle="업종과 규모에 관계없이 지금 가장 필요한 지점부터 AI를 적용합니다."
        />

        <div className="grid w-full gap-6 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <ServiceCard key={service.number} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
