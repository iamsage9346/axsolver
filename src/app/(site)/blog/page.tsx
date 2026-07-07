import type { Metadata } from "next";
import { ComingSoonSection } from "@/components/site/coming-soon-section";

export const metadata: Metadata = {
  title: "테크 블로그 | SOLVER",
  description: "SOLVER의 AI 도입 사례와 기술 이야기.",
};

export default function BlogPage() {
  return (
    <ComingSoonSection
      eyebrow="Tech Blog"
      title="테크 블로그"
      subtitle="AI 도입 과정에서 얻은 인사이트와 기술 이야기를 준비하고 있습니다."
    />
  );
}
