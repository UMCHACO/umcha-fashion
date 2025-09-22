import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles, Shirt, Crown, Watch, Gem, Scissors, Palette } from "lucide-react";
import heroImage from "@/assets/hero-fashion-tech.jpg";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

export const Hero = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { toast } = useToast();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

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
          alt="UMCHA Fashion Technology" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero/80"></div>
      </div>

      {/* Scattered Fashion Items */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Fashion Icons that scatter on mouse move */}
        <div 
          className="absolute top-20 left-10 text-primary/30 transition-transform duration-300 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 15}px) rotate(${mousePosition.x * 5}deg)`
          }}
        >
          <Shirt className="w-8 h-8" />
        </div>
        
        <div 
          className="absolute top-32 right-16 text-secondary/30 transition-transform duration-500 ease-out"
          style={{
            transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * 20}px) rotate(${mousePosition.x * -8}deg)`
          }}
        >
          <Crown className="w-6 h-6" />
        </div>
        
        <div 
          className="absolute bottom-40 left-20 text-primary-light/30 transition-transform duration-400 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 25}px, ${mousePosition.y * -10}px) rotate(${mousePosition.y * 6}deg)`
          }}
        >
          <Watch className="w-7 h-7" />
        </div>
        
        <div 
          className="absolute top-1/2 left-1/4 text-secondary-light/30 transition-transform duration-600 ease-out"
          style={{
            transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * 25}px) rotate(${mousePosition.x * 10}deg)`
          }}
        >
          <Gem className="w-5 h-5" />
        </div>
        
        <div 
          className="absolute bottom-28 right-32 text-primary/30 transition-transform duration-350 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 18}px, ${mousePosition.y * -20}px) rotate(${mousePosition.y * -7}deg)`
          }}
        >
          <Scissors className="w-6 h-6" />
        </div>
        
        <div 
          className="absolute top-40 left-1/2 text-secondary/30 transition-transform duration-450 ease-out"
          style={{
            transform: `translate(${mousePosition.x * -12}px, ${mousePosition.y * 18}px) rotate(${mousePosition.x * -5}deg)`
          }}
        >
          <Palette className="w-8 h-8" />
        </div>
        
        {/* Background blur elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-24 h-24 bg-secondary/5 rounded-full blur-lg animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary-light/5 rounded-full blur-md animate-pulse delay-500"></div>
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
        <p className="text-xl md:text-2xl text-primary-foreground/90 mb-4 font-light">
          Your Fashion Super App
        </p>

        {/* Description */}
        <p className="text-lg md:text-xl text-primary-foreground/70 mb-12 max-w-3xl mx-auto leading-relaxed">
          Revolutionizing fashion e-commerce with AI-powered personal shopping
          and seamless cross-platform management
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
          >
            {isLoading ? "Joining..." : "Join Waitlist"}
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