import { TrendingUp, Calendar, IndianRupee } from "lucide-react";
import { Button } from "./ui/button";

const MSPSection = () => {
  const mspData = [
    { crop: "गेहूं", price: "₹2,275", unit: "प्रति क्विंटल", change: "+5.3%" },
    { crop: "धान (सामान्य)", price: "₹2,183", unit: "प्रति क्विंटल", change: "+7.0%" },
    { crop: "मक्का", price: "₹2,090", unit: "प्रति क्विंटल", change: "+6.2%" },
    { crop: "चना", price: "₹5,440", unit: "प्रति क्विंटल", change: "+4.5%" },
    { crop: "सरसों", price: "₹5,650", unit: "प्रति क्विंटल", change: "+8.1%" },
    { crop: "सोयाबीन", price: "₹4,600", unit: "प्रति क्विंटल", change: "+5.8%" },
  ];

  return (
    <section id="msp" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-4">
              <IndianRupee className="inline h-4 w-4 mr-1" />
              MSP दरें 2025-26
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              न्यूनतम समर्थन मूल्य <span className="text-primary">(MSP)</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              सरकार द्वारा घोषित ताजा MSP दरें देखें। यह सुनिश्चित करता है कि किसानों को 
              उनकी फसल का उचित मूल्य मिले।
            </p>

            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-5 w-5 text-primary" />
                <span>अपडेटेड: जनवरी 2026</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span>रबी सीजन</span>
              </div>
            </div>

            <Button size="lg" className="font-semibold">
              सभी फसलों की MSP देखें
            </Button>
          </div>

          {/* Right - MSP Table */}
          <div className="bg-background rounded-2xl border border-border card-shadow overflow-hidden animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="p-6 border-b border-border bg-muted/50">
              <h3 className="font-bold text-foreground text-lg">प्रमुख फसलों की MSP</h3>
            </div>
            <div className="divide-y divide-border">
              {mspData.map((item, index) => (
                <div 
                  key={item.crop}
                  className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{item.crop}</p>
                      <p className="text-sm text-muted-foreground">{item.unit}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground text-lg">{item.price}</p>
                    <p className="text-sm text-primary font-medium">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      {item.change}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MSPSection;
