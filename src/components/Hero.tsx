import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-fashion-tech.jpg";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export const Hero = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleJoinWaitlist = async () => {
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address",
        variant: "destructive"
      });
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('waitlist')
        .insert([{ email }]);

      if (error) {
        if (error.code === '23505') {
          toast({
            title: "Already on waitlist",
            description: "This email is already registered for the waitlist",
            variant: "destructive"
          });
        } else {
          throw error;
        }
      } else {
        toast({
          title: "Welcome to the waitlist!",
          description: "We'll notify you when UMCHA launches"
        });
        setEmail("");
      }
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="AI-powered fashion shopping app with smart wardrobe management and one-click returns across all brands" 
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
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-transparent bg-gradient-to-r from-primary-light to-secondary bg-clip-text mb-6 leading-tight drop-shadow-2xl [text-shadow:2px_2px_2px_rgba(0,0,0,0.12)]">
          UMCHA
        </h1>

        {/* Subtitle */}
        <h2 className="text-xl md:text-2xl text-primary-foreground/90 mb-4 font-light">
          The AI Fashion Stylist & Shopping Super App
        </h2>

        {/* SEO Description */}
        <p className="text-lg md:text-xl text-primary-foreground/70 mb-8 max-w-3xl mx-auto leading-relaxed">
          Shop all fashion brands in one place. UMCHA consolidates your entire fashion life—AI-powered styling, one-click returns across platforms, and intelligent wardrobe management. Experience the future of fashion e-commerce with personalized outfit recommendations, hassle-free return tracking, and seamless cross-brand shopping. Your AI concierge for effortless style, smarter purchases, and zero return headaches.
        </p>

        {/* Email Input & CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-card/10 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 focus:border-primary focus:ring-primary"
            onKeyPress={(e) => e.key === 'Enter' && handleJoinWaitlist()}
          />
          <Button 
            variant="hero" 
            size="lg"
            onClick={handleJoinWaitlist}
            disabled={isLoading}
            className="group whitespace-nowrap"
            aria-label="Join UMCHA waitlist for early access"
          >
            {isLoading ? "Joining..." : "Get Early Access"}
            {!isLoading && <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />}
          </Button>
        </div>

        {/* Stats or Social Proof */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 text-primary-foreground/60">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
            <span className="text-sm">AI Shopping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-300"></div>
            <span className="text-sm">Returns Fixed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-secondary-light rounded-full animate-pulse delay-700"></div>
            <span className="text-sm">Styling Revamped</span>
          </div>
        </div>
      </div>
    </section>
  );
};