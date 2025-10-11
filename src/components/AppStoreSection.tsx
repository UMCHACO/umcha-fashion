import { Apple } from "lucide-react";
import appIcon from "@/assets/umcha-app-icon.png";

export const AppStoreSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-card/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 max-w-4xl mx-auto">
          {/* App Icon */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
            <img 
              src={appIcon} 
              alt="UMCHA App Icon" 
              className="w-40 h-40 md:w-48 md:h-48 rounded-3xl shadow-elegant relative z-10 animate-in zoom-in duration-700"
            />
          </div>

          {/* Coming Soon Badge */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-card border border-primary/20 rounded-2xl shadow-soft mb-4">
              <Apple className="w-8 h-8 text-foreground" />
              <div>
                <p className="text-sm text-muted-foreground font-medium">Coming Soon to</p>
                <p className="text-xl font-bold text-foreground">Apple App Store</p>
              </div>
            </div>
            
            <p className="text-muted-foreground max-w-md">
              Get ready to experience seamless fashion shopping on iOS. 
              Join the waitlist to be notified when we launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
