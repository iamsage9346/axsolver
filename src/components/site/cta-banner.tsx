import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Container } from "@/components/site/container";

export function CtaBanner({
  title,
  subtitle,
  buttonLabel,
  href,
}: {
  title: string;
  subtitle: string;
  buttonLabel: string;
  href: string;
}) {
  return (
    <section className="bg-tone-a py-20">
      <Container className="flex justify-center">
        <GlassCard strong className="flex w-full max-w-2xl flex-col items-center gap-6 p-10 text-center sm:p-14">
          <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
          <p className="max-w-md text-base leading-relaxed text-fg-muted">{subtitle}</p>
          <Link href={href}>
            <Button variant="primary">{buttonLabel}</Button>
          </Link>
        </GlassCard>
      </Container>
    </section>
  );
}
