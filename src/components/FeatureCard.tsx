import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient?: string;
}

export const FeatureCard = ({ icon: Icon, title, description, gradient = "from-primary/10 to-secondary/5" }: FeatureCardProps) => {
  return (
    <Card className="group relative overflow-hidden border-0 bg-card/50 backdrop-blur-sm shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-2">
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
      
      {/* Content */}
      <div className="relative p-8">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-primary mb-6 shadow-medium group-hover:shadow-glow transition-all duration-300 group-hover:scale-110">
          <Icon className="w-8 h-8 text-primary-foreground" />
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
          {description}
        </p>

        {/* Hover Effect Line */}
        <div className="absolute bottom-0 left-0 h-1 bg-gradient-primary w-0 group-hover:w-full transition-all duration-500"></div>
      </div>
    </Card>
  );
};