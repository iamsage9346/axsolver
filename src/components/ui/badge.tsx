import { type HTMLAttributes } from "react";

export function Badge({ className = "", children, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-pill border border-glass-border bg-glass px-3 py-1.5 text-xs text-fg-muted backdrop-blur-2xl",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}
