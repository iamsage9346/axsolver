import Link from "next/link";
import { Container } from "@/components/site/container";

const QUICK_LINKS = [
  { label: "회사 소개", href: "/" },
  { label: "AI 강습", href: "/class" },
  { label: "테크 블로그", href: "/blog" },
];

export function Footer() {
  return (
    <footer className="border-t border-glass-border py-12">
      <Container className="flex flex-col gap-10 text-sm text-fg-subtle sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-fg">SOLVER</span>
          <p>대표 [대표자명] · 사업자등록번호 [000-00-00000]</p>
          <p>[사업장 주소 입력 예정]</p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle">
            바로가기
          </span>
          {QUICK_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-fg">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2 sm:items-end sm:text-right">
          <p>이메일 hello@axsolver.com</p>
          <p>전화 [연락처 입력 예정]</p>
          <p className="mt-2 text-xs text-fg-subtle/80">© {new Date().getFullYear()} SOLVER. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
