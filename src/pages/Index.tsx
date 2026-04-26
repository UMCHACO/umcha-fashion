import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { CTASection } from "@/components/CTASection";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <CTASection />
    </main>
  );
};

export default Index;
