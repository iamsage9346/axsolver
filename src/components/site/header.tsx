"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/site/container";

const NAV_ITEMS = [
  { label: "회사 소개", href: "/" },
  { label: "AI 강습", href: "/class" },
  { label: "테크 블로그", href: "/blog" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 py-4">
      <Container>
        <div className="flex items-center justify-between rounded-pill border border-glass-border bg-glass px-5 py-3 backdrop-blur-2xl">
          <Link href="/" className="text-sm font-semibold tracking-tight text-fg">
            SOLVER
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "text-sm transition-colors",
                    isActive ? "text-fg" : "text-fg-muted hover:text-fg",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link href="/contact">
            <Button variant="primary" className="px-5 py-2 text-sm">
              영업 문의하기
            </Button>
          </Link>
        </div>
      </Container>
    </header>
  );
}
