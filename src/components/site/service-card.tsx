"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";

export type Service = {
  number: string;
  title: string;
  summary: string;
  tags: string[];
  detail: string;
};

export function ServiceCard({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);

  return (
    <GlassCard className="flex flex-col gap-4 p-8">
      <span className="text-xs font-medium text-fg-subtle">{service.number}</span>
      <h3 className="text-xl font-semibold text-fg">{service.title}</h3>
      <p className="text-sm leading-relaxed text-fg-muted">{service.summary}</p>

      <div className="flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-pill border border-glass-border px-3 py-1 text-xs text-fg-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <div
        className={[
          "grid transition-[grid-template-rows] duration-300 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        ].join(" ")}
      >
        <div className="overflow-hidden">
          <p className="pt-2 text-sm leading-relaxed text-fg-muted">{service.detail}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex items-center gap-1.5 self-start text-sm font-medium text-fg transition-colors hover:text-fg-muted"
      >
        {open ? "접기" : "자세히 보기"}
        <span
          className={[
            "inline-block transition-transform duration-300 ease-out",
            open ? "rotate-180" : "",
          ].join(" ")}
        >
          ▾
        </span>
      </button>
    </GlassCard>
  );
}
