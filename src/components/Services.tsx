import { Sprout, Bug, IndianRupee } from "lucide-react";
import ServiceCard from "./ServiceCard";

const Services = () => {
  const services = [
    {
      icon: Sprout,
      title: "फसल सिफारिश",
      description: "अपनी मिट्टी, जलवायु और क्षेत्र के अनुसार सबसे अच्छी फसल की सिफारिश पाएं।",
      features: [
        "मिट्टी परीक्षण आधारित सुझाव",
        "मौसम अनुसार फसल चयन",
        "उपज अनुमान और लाभ कैलकुलेटर",
        "बीज और खाद की जानकारी"
      ],
      variant: "default" as const
    },
    {
      icon: Bug,
      title: "फसल रोग पहचान",
      description: "फोटो अपलोड करें और तुरंत जानें कि आपकी फसल को क्या बीमारी है और उसका इलाज क्या है।",
      features: [
        "AI आधारित रोग पहचान",
        "तुरंत उपचार सुझाव",
        "कीटनाशक और दवाइयों की जानकारी",
        "रोकथाम के टिप्स"
      ],
      variant: "featured" as const
    },
    {
      icon: IndianRupee,
      title: "MSP और सरकारी योजनाएं",
      description: "न्यूनतम समर्थन मूल्य और सभी सरकारी योजनाओं की ताजा जानकारी एक जगह पाएं।",
      features: [
        "ताजा MSP दरें",
        "PM-KISAN योजना",
        "फसल बीमा योजना",
        "सब्सिडी और अनुदान"
      ],
      variant: "default" as const
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 nature-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            हमारी सेवाएं
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            किसानों के लिए <span className="text-primary">तीन प्रमुख सेवाएं</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            आधुनिक तकनीक का उपयोग करके अपनी खेती को और भी बेहतर बनाएं
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              features={service.features}
              variant={service.variant}
              delay={`${0.1 + index * 0.1}s`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
