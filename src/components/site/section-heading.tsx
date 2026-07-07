export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <div className={["flex max-w-2xl flex-col gap-4", alignment].join(" ")}>
      {eyebrow ? (
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
      {subtitle ? <p className="text-base leading-relaxed text-fg-muted sm:text-lg">{subtitle}</p> : null}
    </div>
  );
}
