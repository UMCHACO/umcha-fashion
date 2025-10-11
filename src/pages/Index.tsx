import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { AppStoreSection } from "@/components/AppStoreSection";
import { CTASection } from "@/components/CTASection";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <AppStoreSection />
      <Features />
      <CTASection />
    </main>
  );
};

export default Index;
