import { FileText, Shield, Wallet, Tractor, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";

const SchemesSection = () => {
  const schemes = [
    {
      icon: Wallet,
      title: "PM-KISAN सम्मान निधि",
      description: "हर साल ₹6,000 सीधे बैंक खाते में",
      benefits: ["₹2,000 की 3 किस्तें", "सीधा बैंक ट्रांसफर", "ऑनलाइन आवेदन"],
      color: "bg-primary"
    },
    {
      icon: Shield,
      title: "प्रधानमंत्री फसल बीमा योजना",
      description: "फसल नुकसान पर पूर्ण सुरक्षा",
      benefits: ["कम प्रीमियम", "प्राकृतिक आपदा कवर", "त्वरित क्लेम"],
      color: "bg-secondary"
    },
    {
      icon: Tractor,
      title: "कृषि यंत्र सब्सिडी",
      description: "ट्रैक्टर और उपकरणों पर 50% तक सब्सिडी",
      benefits: ["ट्रैक्टर सब्सिडी", "कृषि उपकरण", "सोलर पंप योजना"],
      color: "bg-accent"
    },
    {
      icon: FileText,
      title: "किसान क्रेडिट कार्ड",
      description: "कम ब्याज दर पर आसान ऋण",
      benefits: ["4% ब्याज दर", "₹3 लाख तक ऋण", "सरल प्रक्रिया"],
      color: "bg-primary"
    }
  ];

  return (
    <section id="schemes" className="py-20 md:py-28 nature-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            सरकारी योजनाएं
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            किसानों के लिए <span className="text-primary">प्रमुख योजनाएं</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            सरकार की विभिन्न योजनाओं का लाभ उठाएं और अपनी खेती को आर्थिक रूप से मजबूत बनाएं
          </p>
        </div>

        {/* Schemes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
          {schemes.map((scheme, index) => (
            <div 
              key={scheme.title}
              className="bg-card rounded-2xl border border-border p-6 card-shadow hover:-translate-y-1 transition-all duration-300 animate-fade-in group"
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl ${scheme.color} flex items-center justify-center mb-4`}>
                <scheme.icon className="h-6 w-6 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="font-bold text-foreground mb-2">{scheme.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{scheme.description}</p>

              {/* Benefits */}
              <ul className="space-y-2 mb-4">
                {scheme.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>

              {/* Link */}
              <a 
                href="#" 
                className="inline-flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all"
              >
                विस्तार से जानें
                <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" variant="outline" className="font-semibold">
            सभी योजनाएं देखें
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SchemesSection;
