import { TrendingUp, Calendar, IndianRupee, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { ScrollArea } from "./ui/scroll-area";

interface MSPDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const MSPDetailDialog = ({ open, onOpenChange }: MSPDetailDialogProps) => {
  const { t, language } = useLanguage();

  const allMSPData = {
    kharif: [
      { crop: { hi: "धान (सामान्य)", en: "Paddy (Common)" }, price: "₹2,183", change: "+7.0%" },
      { crop: { hi: "धान (ग्रेड A)", en: "Paddy (Grade A)" }, price: "₹2,203", change: "+6.8%" },
      { crop: { hi: "ज्वार (हाइब्रिड)", en: "Jowar (Hybrid)" }, price: "₹3,180", change: "+5.2%" },
      { crop: { hi: "ज्वार (मालदंडी)", en: "Jowar (Maldandi)" }, price: "₹3,225", change: "+5.0%" },
      { crop: { hi: "बाजरा", en: "Bajra" }, price: "₹2,500", change: "+4.8%" },
      { crop: { hi: "मक्का", en: "Maize" }, price: "₹2,090", change: "+6.2%" },
      { crop: { hi: "रागी", en: "Ragi" }, price: "₹3,846", change: "+4.5%" },
      { crop: { hi: "अरहर (तूर)", en: "Arhar (Tur)" }, price: "₹7,000", change: "+3.8%" },
      { crop: { hi: "मूंग", en: "Moong" }, price: "₹8,558", change: "+4.2%" },
      { crop: { hi: "उड़द", en: "Urad" }, price: "₹6,950", change: "+3.5%" },
      { crop: { hi: "मूंगफली", en: "Groundnut" }, price: "₹6,377", change: "+5.8%" },
      { crop: { hi: "सूरजमुखी के बीज", en: "Sunflower Seed" }, price: "₹6,760", change: "+4.9%" },
      { crop: { hi: "सोयाबीन", en: "Soybean" }, price: "₹4,600", change: "+5.8%" },
      { crop: { hi: "तिल", en: "Sesamum" }, price: "₹8,635", change: "+6.1%" },
      { crop: { hi: "नाइजर सीड्स", en: "Niger Seed" }, price: "₹7,734", change: "+5.5%" },
      { crop: { hi: "कपास (मध्यम रेशा)", en: "Cotton (Medium Staple)" }, price: "₹6,620", change: "+4.0%" },
      { crop: { hi: "कपास (लंबा रेशा)", en: "Cotton (Long Staple)" }, price: "₹7,020", change: "+3.8%" },
    ],
    rabi: [
      { crop: { hi: "गेहूं", en: "Wheat" }, price: "₹2,275", change: "+5.3%" },
      { crop: { hi: "जौ", en: "Barley" }, price: "₹1,850", change: "+4.8%" },
      { crop: { hi: "चना", en: "Gram" }, price: "₹5,440", change: "+4.5%" },
      { crop: { hi: "मसूर", en: "Masur (Lentil)" }, price: "₹6,425", change: "+5.2%" },
      { crop: { hi: "सरसों", en: "Rapeseed & Mustard" }, price: "₹5,650", change: "+8.1%" },
      { crop: { hi: "कुसुम", en: "Safflower" }, price: "₹5,800", change: "+4.3%" },
      { crop: { hi: "तोरिया", en: "Toria" }, price: "₹5,500", change: "+5.0%" },
    ],
    other: [
      { crop: { hi: "गन्ना", en: "Sugarcane" }, price: "₹315/क्विंटल", change: "+3.2%" },
      { crop: { hi: "जूट", en: "Raw Jute" }, price: "₹5,050", change: "+4.5%" },
      { crop: { hi: "कोपरा (मिलिंग)", en: "Copra (Milling)" }, price: "₹11,160", change: "+5.8%" },
      { crop: { hi: "कोपरा (बॉल)", en: "Copra (Ball)" }, price: "₹12,000", change: "+5.5%" },
    ]
  };

  const translations = {
    title: { hi: "सभी फसलों की MSP दरें 2025-26", en: "All Crops MSP Rates 2025-26" },
    kharif: { hi: "खरीफ फसलें", en: "Kharif Crops" },
    rabi: { hi: "रबी फसलें", en: "Rabi Crops" },
    other: { hi: "अन्य फसलें", en: "Other Crops" },
    crop: { hi: "फसल", en: "Crop" },
    msp: { hi: "MSP (₹/क्विंटल)", en: "MSP (₹/Quintal)" },
    change: { hi: "बदलाव", en: "Change" },
    note: { hi: "नोट: ये दरें केंद्र सरकार द्वारा घोषित हैं। राज्य सरकारें अतिरिक्त बोनस दे सकती हैं।", en: "Note: These rates are announced by the Central Government. State governments may provide additional bonuses." },
    source: { hi: "स्रोत: कृषि एवं किसान कल्याण मंत्रालय", en: "Source: Ministry of Agriculture & Farmers Welfare" }
  };

  const renderTable = (data: typeof allMSPData.kharif, title: string) => (
    <div className="mb-8">
      <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
        <IndianRupee className="h-5 w-5" />
        {title}
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-muted">
              <th className="text-left p-3 font-semibold text-foreground border-b">{translations.crop[language]}</th>
              <th className="text-right p-3 font-semibold text-foreground border-b">{translations.msp[language]}</th>
              <th className="text-right p-3 font-semibold text-foreground border-b">{translations.change[language]}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="hover:bg-muted/50 transition-colors">
                <td className="p-3 border-b text-foreground">{item.crop[language]}</td>
                <td className="p-3 border-b text-right font-semibold text-foreground">{item.price}</td>
                <td className="p-3 border-b text-right">
                  <span className="text-primary font-medium flex items-center justify-end gap-1">
                    <TrendingUp className="h-3 w-3" />
                    {item.change}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <IndianRupee className="h-6 w-6 text-primary" />
            {translations.title[language]}
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {t("msp.updated")}
          </span>
        </div>

        <ScrollArea className="h-[60vh] pr-4">
          {renderTable(allMSPData.kharif, translations.kharif[language])}
          {renderTable(allMSPData.rabi, translations.rabi[language])}
          {renderTable(allMSPData.other, translations.other[language])}
          
          <div className="mt-6 p-4 bg-muted rounded-lg text-sm text-muted-foreground space-y-2">
            <p>{translations.note[language]}</p>
            <p className="font-medium">{translations.source[language]}</p>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default MSPDetailDialog;
