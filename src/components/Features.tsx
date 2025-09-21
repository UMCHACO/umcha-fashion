import { FeatureCard } from "@/components/FeatureCard";
import { ShoppingBag, Bot, Shirt, TrendingUp } from "lucide-react";

export const Features = () => {
  const features = [
    {
      icon: ShoppingBag,
      title: "Universal Platform Management",
      description: "One app seamlessly integrates with all major e-commerce platforms for unified shopping experience.",
      gradient: "from-primary/10 to-primary-light/5"
    },
    {
      icon: Bot,
      title: "AI Personal Shopper",
      description: "Intelligent agents handle cart consolidation, returns automation, and personalized styling recommendations.",
      gradient: "from-secondary/10 to-secondary-light/5"
    },
    {
      icon: Shirt,
      title: "Smart Wardrobe Sync",
      description: "Virtual closet management with AI-driven outfit suggestions and personalized style recommendations.",
      gradient: "from-primary-light/10 to-secondary/5"
    },
    {
      icon: TrendingUp,
      title: "Seller Empowerment",
      description: "Enable fashion sellers to scale across platforms with unified dashboard management and analytics.",
      gradient: "from-secondary-light/10 to-primary/5"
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
            Everything You Need for
            <span className="block text-transparent bg-gradient-primary bg-clip-text">
              Fashion Success
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From AI-powered personal shopping to seamless platform integration, 
            we've reimagined every aspect of fashion e-commerce.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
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