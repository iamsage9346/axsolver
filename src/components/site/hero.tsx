import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { CountUp } from "@/components/ui/count-up";
import { Container } from "@/components/site/container";

const STATS = [
  { target: 40, suffix: "+", label: "AI 도입 프로젝트" },
  { target: 12, suffix: "주", label: "평균 구축 기간" },
  { target: 93, suffix: "%", label: "평균 응대 자동화율" },
  { static: "24/7", label: "운영 모니터링" },
] as const;

export function Hero() {
  return (
    <section className="pb-24 pt-16 sm:pt-24">
      <Container className="flex flex-col items-center gap-8 text-center">
        <Badge>Business AX Agency, SOLVER</Badge>

        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-fg sm:text-6xl">
          일 잘하는 AI, 우리 팀 업무에 심어드립니다
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
          진단부터 AI 에이전트 개발, 운영 이후 성과 측정까지. 기획자, 개발자,
          디자이너로 구성된 한 팀이 도입 전 과정을 끝까지 책임집니다.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact">
            <Button variant="primary">무료 진단 신청하기</Button>
          </Link>
          <a href="#services">
            <Button variant="secondary">서비스 살펴보기</Button>
          </a>
        </div>

        <GlassCard className="mt-8 grid w-full max-w-4xl grid-cols-2 gap-6 p-8 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="text-2xl font-semibold text-fg sm:text-3xl">
                {"static" in stat ? stat.static : <CountUp target={stat.target} suffix={stat.suffix} />}
              </span>
              <span className="text-xs text-fg-muted sm:text-sm">{stat.label}</span>
            </div>
          ))}
        </GlassCard>
      </Container>
    </section>
  );
}
