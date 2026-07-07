import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/site/container";

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="pb-20 pt-16 sm:pt-24">
      <Container className="flex flex-col items-center gap-6 text-center">
        <Badge>{eyebrow}</Badge>

        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-fg sm:text-6xl">
          {title}
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">{subtitle}</p>
      </Container>
    </section>
  );
}
