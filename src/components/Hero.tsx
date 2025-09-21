import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-fashion-tech.jpg";

export const Hero = () => {
  const handleJoinWaitlist = () => {
    // Placeholder for waitlist functionality
    console.log("Join waitlist clicked");
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="UMCHA Fashion Technology" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero/80"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-24 h-24 bg-secondary/10 rounded-full blur-lg animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary-light/10 rounded-full blur-md animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-card/10 backdrop-blur-sm border border-primary/20 rounded-full mb-8 shadow-soft">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary-foreground">AI-Powered Fashion Revolution</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 leading-tight">
          UMCHA
          <span className="block text-transparent bg-gradient-to-r from-primary-light to-secondary bg-clip-text">
            3
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-primary-foreground/90 mb-4 font-light">
          Your Fashion Super App
        </p>

        {/* Description */}
        <p className="text-lg md:text-xl text-primary-foreground/70 mb-12 max-w-3xl mx-auto leading-relaxed">
          Revolutionizing fashion e-commerce with AI-powered personal shopping
          and seamless cross-platform management
        </p>

        {/* CTA Button */}
        <Button 
          variant="hero" 
          size="lg"
          onClick={handleJoinWaitlist}
          className="group"
        >
          Join Waitlist
          <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Button>

        {/* Stats or Social Proof */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 text-primary-foreground/60">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
            <span className="text-sm">Early Access Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-300"></div>
            <span className="text-sm">AI-First Platform</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary-light rounded-full animate-pulse delay-700"></div>
            <span className="text-sm">Multi-Platform Integration</span>
          </div>
        </div>
      </div>
    </section>
  );
};