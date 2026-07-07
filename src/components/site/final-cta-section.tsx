import { CtaBanner } from "@/components/site/cta-banner";

export function FinalCtaSection() {
  return (
    <CtaBanner
      title="지금, 업무에 AI를 더해보세요"
      subtitle="간단한 정보만 남겨주시면 담당자가 확인 후 빠르게 연락드립니다."
      buttonLabel="영업 문의하기"
      href="/contact"
    />
  );
}
