import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/landing/hero";
import { TrustedBy } from "@/components/landing/trusted-by";
import { TechnicalIntelligence } from "@/components/landing/technical-intelligence";
import { LiveAudit } from "@/components/landing/live-audit";
import { Architecture } from "@/components/landing/architecture";
import { Testimonials } from "@/components/landing/testimonials";
import { Cta } from "@/components/landing/cta";

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative z-10 flex w-full flex-col items-center">
        <Hero />
        <TrustedBy />
        <TechnicalIntelligence />
        <LiveAudit />
        <Architecture />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
