import appIcon from "@/assets/umcha-app-icon.png";
import appStoreBadge from "@/assets/app-store-badge.png";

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
              alt="UMCHA iOS app icon - fashion super app with AI styling and shopping assistant" 
              className="w-40 h-40 md:w-48 md:h-48 rounded-3xl shadow-elegant relative z-10 animate-in zoom-in duration-700"
            />
          </div>

          {/* Coming Soon Badge */}
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground mb-4">Coming Soon</p>
            <img 
              src={appStoreBadge} 
              alt="Download UMCHA fashion app on the Apple App Store - coming soon" 
              className="h-14 w-auto mx-auto opacity-90 hover:opacity-100 transition-opacity cursor-not-allowed"
            />
            
            <p className="text-muted-foreground max-w-md mt-4">
              Get ready to experience seamless fashion shopping on iOS. 
              Join the waitlist to be notified when we launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
