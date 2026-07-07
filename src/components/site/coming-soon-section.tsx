import { GlassCard } from "@/components/ui/glass-card";
import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";

export function ComingSoonSection({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="py-24">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

        <GlassCard className="flex w-full max-w-xl flex-col items-center gap-2 p-12 text-center">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <p className="mt-2 text-sm font-medium text-fg">준비 중입니다</p>
          <p className="text-sm text-fg-muted">곧 더 자세한 내용으로 찾아뵙겠습니다.</p>
        </GlassCard>
      </Container>
    </section>
  );
}
