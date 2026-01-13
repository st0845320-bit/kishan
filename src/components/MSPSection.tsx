import { useState } from "react";
import { TrendingUp, Calendar, IndianRupee } from "lucide-react";
import { Button } from "./ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import MSPDetailDialog from "./MSPDetailDialog";

const MSPSection = () => {
  const { t } = useLanguage();
  const [showMSPDialog, setShowMSPDialog] = useState(false);

  const mspData = [
    { cropKey: "msp.wheat", price: "₹2,275", change: "+5.3%" },
    { cropKey: "msp.paddy", price: "₹2,183", change: "+7.0%" },
    { cropKey: "msp.maize", price: "₹2,090", change: "+6.2%" },
    { cropKey: "msp.gram", price: "₹5,440", change: "+4.5%" },
    { cropKey: "msp.mustard", price: "₹5,650", change: "+8.1%" },
    { cropKey: "msp.soybean", price: "₹4,600", change: "+5.8%" },
  ];

  return (
    <>
      <section id="msp" className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-fade-in">
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-4">
                <IndianRupee className="inline h-4 w-4 mr-1" />
                {t("msp.badge")}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                {t("msp.title1")} <span className="text-primary">{t("msp.title2")}</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                {t("msp.subtitle")}
              </p>

              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>{t("msp.updated")}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span>{t("msp.season")}</span>
                </div>
              </div>

              <Button size="lg" className="font-semibold" onClick={() => setShowMSPDialog(true)}>
                {t("msp.viewAll")}
              </Button>
            </div>

            {/* Right - MSP Table */}
            <div className="bg-background rounded-2xl border border-border card-shadow overflow-hidden animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="p-6 border-b border-border bg-muted/50">
                <h3 className="font-bold text-foreground text-lg">{t("msp.tableTitle")}</h3>
              </div>
              <div className="divide-y divide-border">
                {mspData.map((item, index) => (
                  <div 
                    key={item.cropKey}
                    className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-foreground">{t(item.cropKey)}</p>
                        <p className="text-sm text-muted-foreground">{t("msp.perQuintal")}</p>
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

      <MSPDetailDialog open={showMSPDialog} onOpenChange={setShowMSPDialog} />
    </>
  );
};

export default MSPSection;
