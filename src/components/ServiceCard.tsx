import { LucideIcon } from "lucide-react";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  variant?: "default" | "featured";
  delay?: string;
  targetSection?: string;
}

const ServiceCard = ({ 
  icon: Icon, 
  title, 
  description, 
  features, 
  variant = "default",
  delay = "0s",
  targetSection
}: ServiceCardProps) => {
  const { t } = useLanguage();
  const isFeatured = variant === "featured";

  const handleClick = () => {
    if (targetSection) {
      const element = document.getElementById(targetSection);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div 
      className={`
        relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 animate-fade-in
        ${isFeatured 
          ? "hero-gradient text-primary-foreground elevated-shadow" 
          : "bg-card border border-border card-shadow hover:border-primary/30"
        }
      `}
      style={{ animationDelay: delay }}
    >
      {/* Icon */}
      <div 
        className={`
          w-14 h-14 rounded-xl flex items-center justify-center mb-6
          ${isFeatured 
            ? "bg-primary-foreground/20" 
            : "bg-primary/10"
          }
        `}
      >
        <Icon className={`h-7 w-7 ${isFeatured ? "text-primary-foreground" : "text-primary"}`} />
      </div>

      {/* Content */}
      <h3 className={`text-xl font-bold mb-3 ${isFeatured ? "text-primary-foreground" : "text-foreground"}`}>
        {title}
      </h3>
      <p className={`mb-6 ${isFeatured ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
        {description}
      </p>

      {/* Features List */}
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li 
            key={index} 
            className={`flex items-center gap-3 text-sm ${isFeatured ? "text-primary-foreground/90" : "text-foreground"}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isFeatured ? "bg-secondary" : "bg-primary"}`} />
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Button 
        className={`
          w-full group font-semibold
          ${isFeatured 
            ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90" 
            : ""
          }
        `}
        variant={isFeatured ? "secondary" : "default"}
        onClick={handleClick}
      >
        {t("services.viewInfo")}
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>

      {/* Featured Badge */}
      {isFeatured && (
        <div className="absolute -top-3 right-6 px-4 py-1 gold-gradient text-secondary-foreground text-sm font-semibold rounded-full">
          {t("services.popular")}
        </div>
      )}
    </div>
  );
};

export default ServiceCard;
