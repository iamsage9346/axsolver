import { type ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-pill px-6 py-3 text-sm font-medium transition-all duration-300 ease-out";
  const variants = {
    primary: "bg-fg text-bg hover:bg-white",
    secondary:
      "border border-glass-border-strong bg-glass text-fg backdrop-blur-2xl hover:bg-white/[0.08] hover:border-white/30",
  };

  return <button className={[base, variants[variant], className].join(" ")} {...props} />;
}
