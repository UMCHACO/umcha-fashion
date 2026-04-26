import { ShoppingBag, RotateCcw, Sparkles } from "lucide-react";
import appIcon from "@/assets/umcha-app-icon.png";

const features = [
  {
    number: "01",
    icon: ShoppingBag,
    title: "One Cart. Every Brand.",
    description:
      "Shop Nike, Zara, ASOS, and hundreds of other brands without switching apps. Add to cart anywhere — check out once.",
    cardBg: "bg-gradient-to-br from-violet-600 to-purple-700",
    iconBg: "bg-white/20",
    numberColor: "text-white/10",
  },
  {
    number: "02",
    icon: RotateCcw,
    title: "Returns on Autopilot",
    description:
      "Changed your mind? UMCHA files the return, prints the label, and tracks your refund — across every store, automatically.",
    cardBg: "bg-gradient-to-br from-rose-500 to-pink-600",
    iconBg: "bg-white/20",
    numberColor: "text-white/10",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "An AI That Dresses You",
    description:
      "Tell it your vibe. It learns your size, style, and budget — then shops for you. Like having a personal stylist in your pocket.",
    cardBg: "bg-gradient-to-br from-fuchsia-600 to-pink-500",
    iconBg: "bg-white/20",
    numberColor: "text-white/10",
  },
];

export const Features = () => {
  return (
    <section className="py-28 bg-[#0b0914]">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border border-white/10 bg-white/5">
            <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-violet-300 tracking-wide">
              Built Different
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
            Shopping, finally{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">
              fixed.
            </span>
          </h2>

          <p className="text-xl text-white/50 max-w-2xl mx-auto leading-relaxed font-light">
            We took the three most frustrating parts of fashion e-commerce and made them effortless.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.number}
                className={`${feature.cardBg} rounded-3xl p-8 relative overflow-hidden group cursor-default transition-transform duration-300 hover:-translate-y-2`}
              >
                {/* Background number */}
                <span
                  className={`absolute -top-4 -right-2 text-[10rem] font-black leading-none select-none ${feature.numberColor}`}
                >
                  {feature.number}
                </span>

                {/* Icon */}
                <div
                  className={`relative inline-flex items-center justify-center w-14 h-14 rounded-2xl ${feature.iconBg} mb-8`}
                >
                  <Icon className="w-7 h-7 text-white" strokeWidth={1.75} />
                </div>

                {/* Title */}
                <h3 className="relative text-3xl font-black text-white mb-4 leading-tight">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="relative text-white/75 text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* App Store Strip */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 border border-white/10 rounded-2xl px-10 py-8 bg-white/5">
          {/* App identity */}
          <div className="flex items-center gap-4">
            <img
              src={appIcon}
              alt="UMCHA app icon"
              className="w-16 h-16 rounded-2xl shadow-lg"
            />
            <div>
              <p className="text-white font-bold text-xl leading-tight">UMCHA</p>
              <p className="text-white/40 text-sm">Fashion Super App</p>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden sm:block h-12 w-px bg-white/10" />

          {/* Coming soon label + App Store button */}
          <div className="flex flex-col items-center sm:items-start gap-2">
            <p className="text-white/40 text-xs uppercase tracking-widest">Coming Soon</p>
            <div className="inline-flex items-center gap-3 border border-white/20 rounded-xl px-5 py-3 bg-white/5">
              <svg className="w-7 h-7 text-white flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div>
                <p className="text-white/50 text-xs leading-none mb-1">Download on the</p>
                <p className="text-white font-semibold text-lg leading-none">App Store</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
