import { ArrowRight, Leaf, Shield, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "@/assets/hero-farm.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Indian farmland with golden crops"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/40 text-secondary mb-6 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            <Leaf className="h-4 w-4" />
            <span className="text-sm font-medium">{t("hero.badge")}</span>
          </div>

          {/* Headline */}
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            {t("hero.title1")}{" "}
            <span className="text-secondary">{t("hero.title2")}</span>
          </h1>

          {/* Subheadline */}
          <p 
            className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            {t("hero.subtitle")}
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <Button size="lg" className="text-lg px-8 py-6 font-semibold group">
              {t("hero.cta.start")}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 font-semibold bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20"
            >
              {t("hero.cta.learn")}
            </Button>
          </div>

          {/* Stats */}
          <div 
            className="grid grid-cols-3 gap-6 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <TrendingUp className="h-5 w-5 text-secondary" />
                <span className="text-2xl md:text-3xl font-bold text-primary-foreground">50+</span>
              </div>
              <p className="text-sm text-primary-foreground/70">{t("hero.stats.crops")}</p>
            </div>
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <Shield className="h-5 w-5 text-secondary" />
                <span className="text-2xl md:text-3xl font-bold text-primary-foreground">100+</span>
              </div>
              <p className="text-sm text-primary-foreground/70">{t("hero.stats.diseases")}</p>
            </div>
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                <Leaf className="h-5 w-5 text-secondary" />
                <span className="text-2xl md:text-3xl font-bold text-primary-foreground">20+</span>
              </div>
              <p className="text-sm text-primary-foreground/70">{t("hero.stats.schemes")}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary-foreground/70 rounded-full animate-pulse-soft" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
