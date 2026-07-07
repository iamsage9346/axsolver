import type { Metadata } from "next";
import { ContactSection } from "@/components/site/contact-section";

export const metadata: Metadata = {
  title: "영업 문의 | SOLVER",
  description: "SOLVER에 AI 도입을 문의해보세요.",
};

export default function ContactPage() {
  return <ContactSection />;
}
