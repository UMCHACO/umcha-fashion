import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

export const CTASection = () => {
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
          description: "We'll notify you when UMCHA is available for you."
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
    <section className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-card/10 backdrop-blur-sm border border-primary/20 mb-8 shadow-medium">
            <Mail className="w-10 h-10 text-primary-foreground" />
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Start Your Fashion
            <span className="block text-transparent bg-gradient-to-r from-secondary-light to-primary-light bg-clip-text">
              Revolution Today
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join the waitlist for early access to AI-powered styling, effortless multi-brand shopping, 
            and intelligent return management. Be among the first to experience the future of fashion.
          </p>

          {/* Email Input & CTA Buttons */}
          <div className="flex flex-col gap-6 items-center">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg w-full">
              <Input
                type="email"
                name="email"
                autoComplete="email"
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
                aria-label="Join UMCHA waitlist now for priority access"
              >
                {isLoading ? "Joining..." : "Claim Your Spot"}
                {!isLoading && <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />}
              </Button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 text-primary-foreground/60">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
              <span className="text-sm">AI Shopping</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-300"></div>
              <span className="text-sm">Early Access Priority</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary-light rounded-full animate-pulse delay-700"></div>
              <span className="text-sm">Returns Fixed</span>
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-12 pt-8 border-t border-primary-foreground/10">
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-primary-foreground/60">
              <Link to="/privacy" className="hover:text-primary-foreground transition-colors">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link to="/terms" className="hover:text-primary-foreground transition-colors">
                Terms of Service
              </Link>
              <span>•</span>
              <span>© 2025 UMCHA. All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};