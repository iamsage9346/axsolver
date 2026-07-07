import { GlowBackground } from "@/components/ui/glow-background";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <GlowBackground />
      <Header />
      <main className="relative">{children}</main>
      <Footer />
    </>
  );
}
