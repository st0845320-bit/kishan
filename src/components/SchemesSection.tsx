import { useState } from "react";
import { FileText, Shield, Wallet, Tractor, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import SchemesDetailDialog from "./SchemesDetailDialog";

const SchemesSection = () => {
  const { t } = useLanguage();
  const [showSchemesDialog, setShowSchemesDialog] = useState(false);

  const schemes = [
    {
      icon: Wallet,
      titleKey: "schemes.pmkisan.title",
      descKey: "schemes.pmkisan.desc",
      benefitKeys: ["schemes.pmkisan.b1", "schemes.pmkisan.b2", "schemes.pmkisan.b3"],
      color: "bg-primary"
    },
    {
      icon: Shield,
      titleKey: "schemes.insurance.title",
      descKey: "schemes.insurance.desc",
      benefitKeys: ["schemes.insurance.b1", "schemes.insurance.b2", "schemes.insurance.b3"],
      color: "bg-secondary"
    },
    {
      icon: Tractor,
      titleKey: "schemes.equipment.title",
      descKey: "schemes.equipment.desc",
      benefitKeys: ["schemes.equipment.b1", "schemes.equipment.b2", "schemes.equipment.b3"],
      color: "bg-accent"
    },
    {
      icon: FileText,
      titleKey: "schemes.kcc.title",
      descKey: "schemes.kcc.desc",
      benefitKeys: ["schemes.kcc.b1", "schemes.kcc.b2", "schemes.kcc.b3"],
      color: "bg-primary"
    }
  ];

  return (
    <>
      <section id="schemes" className="py-20 md:py-28 nature-gradient">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              {t("schemes.badge")}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t("schemes.title1")} <span className="text-primary">{t("schemes.title2")}</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              {t("schemes.subtitle")}
            </p>
          </div>

          {/* Schemes Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
            {schemes.map((scheme, index) => (
              <div 
                key={scheme.titleKey}
                className="bg-card rounded-2xl border border-border p-6 card-shadow hover:-translate-y-1 transition-all duration-300 animate-fade-in group cursor-pointer"
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                onClick={() => setShowSchemesDialog(true)}
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl ${scheme.color} flex items-center justify-center mb-4`}>
                  <scheme.icon className="h-6 w-6 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="font-bold text-foreground mb-2">{t(scheme.titleKey)}</h3>
                <p className="text-muted-foreground text-sm mb-4">{t(scheme.descKey)}</p>

                {/* Benefits */}
                <ul className="space-y-2 mb-4">
                  {scheme.benefitKeys.map((benefitKey) => (
                    <li key={benefitKey} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                      {t(benefitKey)}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <span 
                  className="inline-flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all"
                >
                  {t("schemes.learnMore")}
                  <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button size="lg" variant="outline" className="font-semibold" onClick={() => setShowSchemesDialog(true)}>
              {t("schemes.viewAll")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <SchemesDetailDialog open={showSchemesDialog} onOpenChange={setShowSchemesDialog} />
    </>
  );
};

export default SchemesSection;
