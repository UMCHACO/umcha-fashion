import { FeatureCard } from "@/components/FeatureCard";
import { Globe, Brain, Monitor, RotateCcw, Package, Sparkles } from "lucide-react";

export const Features = () => {
  const features = [
    {
      icon: Globe,
      title: "Buy from any platform",
      description: "One app seamlessly integrates with all major e-commerce platforms for unified shopping experience.",
      gradient: "from-primary/10 to-primary-light/5"
    },
    {
      icon: RotateCcw,
      title: "Hassle-Free Returns",
      description: "AI-powered return management automatically processes returns, tracks refunds, and handles multi-platform return requests with zero hassle.",
      gradient: "from-secondary/10 to-secondary-light/5"
    },
    {
      icon: Package,
      title: "Smart Return Analytics",
      description: "Track all your returns in one place. Get insights on return patterns, refund status, and recommendations to reduce future returns with better sizing.",
      gradient: "from-primary-light/10 to-secondary/5"
    },
    {
      icon: Brain,
      title: "AI Personal Shopper",
      description: "Intelligent agents handle cart consolidation, returns automation, and personalized styling recommendations to reduce returns.",
      gradient: "from-secondary-light/10 to-primary/5"
    },
    {
      icon: Monitor,
      title: "Smart Wardrobe Sync",
      description: "Virtual closet management with AI-driven outfit suggestions and personalized style recommendations.",
      gradient: "from-primary/10 to-secondary-light/5"
    },
    {
      icon: Sparkles,
      title: "Perfect Fit Guarantee",
      description: "Advanced sizing AI and virtual try-on technology ensure you get the right fit the first time, minimizing returns.",
      gradient: "from-secondary/10 to-primary-light/5"
    }
  ];

  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-primary">Revolutionary Features</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Everything You Need to
            <span className="block text-transparent bg-gradient-primary bg-clip-text">
              Shop Fashion Smarter
            </span>
          </h2>
          
          <h3 className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From AI-powered personal styling to seamless multi-brand shopping and hassle-free returns, 
            we've reimagined every aspect of fashion e-commerce for the modern shopper.
          </h3>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="animate-in slide-in-from-bottom duration-700" style={{ animationDelay: `${index * 150}ms` }}>
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};