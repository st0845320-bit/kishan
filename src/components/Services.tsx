import { Sprout, Bug, IndianRupee } from "lucide-react";
import ServiceCard from "./ServiceCard";
import { useLanguage } from "@/contexts/LanguageContext";

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Sprout,
      title: t("services.crop.title"),
      description: t("services.crop.desc"),
      features: [
        t("services.crop.f1"),
        t("services.crop.f2"),
        t("services.crop.f3"),
        t("services.crop.f4"),
      ],
      variant: "default" as const,
      targetSection: "crop-recommendation"
    },
    {
      icon: Bug,
      title: t("services.disease.title"),
      description: t("services.disease.desc"),
      features: [
        t("services.disease.f1"),
        t("services.disease.f2"),
        t("services.disease.f3"),
        t("services.disease.f4"),
      ],
      variant: "featured" as const,
      targetSection: "disease-detection"
    },
    {
      icon: IndianRupee,
      title: t("services.msp.title"),
      description: t("services.msp.desc"),
      features: [
        t("services.msp.f1"),
        t("services.msp.f2"),
        t("services.msp.f3"),
        t("services.msp.f4"),
      ],
      variant: "default" as const,
      targetSection: "msp"
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 nature-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            {t("services.badge")}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("services.title1")} <span className="text-primary">{t("services.title2")}</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            {t("services.subtitle")}
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              features={service.features}
              variant={service.variant}
              delay={`${0.1 + index * 0.1}s`}
              targetSection={service.targetSection}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
