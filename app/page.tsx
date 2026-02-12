import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { MarqueeSection } from "@/components/marquee-section";
import { ProductReveal } from "@/components/product-reveal";
import { SpecsSection } from "@/components/specs-section";
import { PhilosophySection } from "@/components/philosophy-section";
import { PreorderSection } from "@/components/preorder-section";
import { Footer } from "@/components/footer";
import { GrainOverlay } from "@/components/grain-overlay";
import { CursorGlow } from "@/components/cursor-glow";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <GrainOverlay />
      <CursorGlow />
      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <ProductReveal />
      <SpecsSection />
      <PhilosophySection />
      <PreorderSection />
      <Footer />
    </main>
  );
}
