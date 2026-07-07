import { type HTMLAttributes } from "react";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  strong?: boolean;
};

export function GlassCard({ strong, className = "", ...props }: GlassCardProps) {
  return (
    <div
      className={[
        "rounded-card border border-t-white/20 backdrop-blur-2xl",
        "shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:scale-[1.015] hover:border-white/30 hover:shadow-[0_16px_48px_rgba(255,255,255,0.06)]",
        strong
          ? "bg-glass-strong border-glass-border-strong"
          : "bg-glass border-glass-border",
        className,
      ].join(" ")}
      {...props}
    />
  );
}
