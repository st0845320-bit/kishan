import { useState } from "react";
import { MapPin, Leaf, Sun, Sparkles, ArrowRight, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useLanguage } from "@/contexts/LanguageContext";

const CropRecommendationForm = () => {
  const { t, language } = useLanguage();
  const [location, setLocation] = useState("");
  const [soilType, setSoilType] = useState("");
  const [season, setSeason] = useState("");
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const LOCATIONS = [
    { value: "punjab", labelKey: "state.punjab" },
    { value: "haryana", labelKey: "state.haryana" },
    { value: "uttar-pradesh", labelKey: "state.up" },
    { value: "madhya-pradesh", labelKey: "state.mp" },
    { value: "rajasthan", labelKey: "state.rajasthan" },
    { value: "gujarat", labelKey: "state.gujarat" },
    { value: "maharashtra", labelKey: "state.maharashtra" },
    { value: "karnataka", labelKey: "state.karnataka" },
    { value: "andhra-pradesh", labelKey: "state.ap" },
    { value: "tamil-nadu", labelKey: "state.tn" },
    { value: "west-bengal", labelKey: "state.wb" },
    { value: "bihar", labelKey: "state.bihar" },
  ];

  const SOIL_TYPES = [
    { value: "alluvial", labelKey: "soil.alluvial" },
    { value: "black", labelKey: "soil.black" },
    { value: "red", labelKey: "soil.red" },
    { value: "laterite", labelKey: "soil.laterite" },
    { value: "sandy", labelKey: "soil.sandy" },
    { value: "clay", labelKey: "soil.clay" },
    { value: "loamy", labelKey: "soil.loamy" },
  ];

  const SEASONS = [
    { value: "kharif", labelKey: "season.kharif" },
    { value: "rabi", labelKey: "season.rabi" },
    { value: "zaid", labelKey: "season.zaid" },
  ];

  interface CropRecommendation {
    name: string;
    nameHindi: string;
    suitability: number;
    benefits: { hi: string; en: string }[];
    waterNeeds: { hi: string; en: string };
    growthPeriod: { hi: string; en: string };
  }

  const getCropRecommendations = (
    _location: string,
    soilType: string,
    season: string
  ): CropRecommendation[] => {
    const recommendations: Record<string, CropRecommendation[]> = {
      "kharif-alluvial": [
        { name: "Rice", nameHindi: "धान", suitability: 95, benefits: [{ hi: "उच्च उपज", en: "High yield" }, { hi: "बाजार में अच्छी मांग", en: "Good market demand" }, { hi: "MSP उपलब्ध", en: "MSP available" }], waterNeeds: { hi: "उच्च", en: "High" }, growthPeriod: { hi: "120-150 दिन", en: "120-150 days" } },
        { name: "Maize", nameHindi: "मक्का", suitability: 88, benefits: [{ hi: "कम पानी", en: "Less water" }, { hi: "पशु चारे के लिए उपयुक्त", en: "Suitable for fodder" }, { hi: "जल्दी तैयार", en: "Quick harvest" }], waterNeeds: { hi: "मध्यम", en: "Medium" }, growthPeriod: { hi: "90-120 दिन", en: "90-120 days" } },
        { name: "Sugarcane", nameHindi: "गन्ना", suitability: 85, benefits: [{ hi: "लंबी अवधि की फसल", en: "Long duration crop" }, { hi: "अच्छी आय", en: "Good income" }, { hi: "बहुउपयोगी", en: "Multi-purpose" }], waterNeeds: { hi: "उच्च", en: "High" }, growthPeriod: { hi: "12-18 महीने", en: "12-18 months" } },
      ],
      "kharif-black": [
        { name: "Cotton", nameHindi: "कपास", suitability: 92, benefits: [{ hi: "नकदी फसल", en: "Cash crop" }, { hi: "निर्यात योग्य", en: "Exportable" }, { hi: "MSP उपलब्ध", en: "MSP available" }], waterNeeds: { hi: "मध्यम", en: "Medium" }, growthPeriod: { hi: "150-180 दिन", en: "150-180 days" } },
        { name: "Soybean", nameHindi: "सोयाबीन", suitability: 90, benefits: [{ hi: "प्रोटीन से भरपूर", en: "Rich in protein" }, { hi: "तेल उत्पादन", en: "Oil production" }, { hi: "मिट्टी सुधार", en: "Soil improvement" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "90-120 दिन", en: "90-120 days" } },
        { name: "Sorghum", nameHindi: "ज्वार", suitability: 85, benefits: [{ hi: "सूखा सहनशील", en: "Drought tolerant" }, { hi: "पशु चारा", en: "Animal fodder" }, { hi: "कम लागत", en: "Low cost" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "100-120 दिन", en: "100-120 days" } },
      ],
      "rabi-alluvial": [
        { name: "Wheat", nameHindi: "गेहूं", suitability: 96, benefits: [{ hi: "मुख्य खाद्य फसल", en: "Main food crop" }, { hi: "MSP गारंटी", en: "MSP guarantee" }, { hi: "भंडारण आसान", en: "Easy storage" }], waterNeeds: { hi: "मध्यम", en: "Medium" }, growthPeriod: { hi: "120-150 दिन", en: "120-150 days" } },
        { name: "Mustard", nameHindi: "सरसों", suitability: 88, benefits: [{ hi: "तेल उत्पादन", en: "Oil production" }, { hi: "कम पानी", en: "Less water" }, { hi: "अच्छी कीमत", en: "Good price" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "110-140 दिन", en: "110-140 days" } },
        { name: "Gram", nameHindi: "चना", suitability: 85, benefits: [{ hi: "दाल के लिए", en: "For pulses" }, { hi: "नाइट्रोजन स्थिरीकरण", en: "Nitrogen fixation" }, { hi: "कम सिंचाई", en: "Less irrigation" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "90-120 दिन", en: "90-120 days" } },
      ],
      "rabi-black": [
        { name: "Wheat", nameHindi: "गेहूं", suitability: 90, benefits: [{ hi: "मुख्य खाद्य फसल", en: "Main food crop" }, { hi: "MSP गारंटी", en: "MSP guarantee" }, { hi: "भंडारण आसान", en: "Easy storage" }], waterNeeds: { hi: "मध्यम", en: "Medium" }, growthPeriod: { hi: "120-150 दिन", en: "120-150 days" } },
        { name: "Chickpea", nameHindi: "चना", suitability: 92, benefits: [{ hi: "दाल उत्पादन", en: "Pulse production" }, { hi: "मिट्टी सुधार", en: "Soil improvement" }, { hi: "कम लागत", en: "Low cost" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "90-120 दिन", en: "90-120 days" } },
        { name: "Safflower", nameHindi: "कुसुम", suitability: 80, benefits: [{ hi: "तेल उत्पादन", en: "Oil production" }, { hi: "सूखा सहनशील", en: "Drought tolerant" }, { hi: "औषधीय उपयोग", en: "Medicinal use" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "120-150 दिन", en: "120-150 days" } },
      ],
      "zaid-alluvial": [
        { name: "Watermelon", nameHindi: "तरबूज", suitability: 90, benefits: [{ hi: "जल्दी आय", en: "Quick income" }, { hi: "उच्च मांग", en: "High demand" }, { hi: "कम अवधि", en: "Short duration" }], waterNeeds: { hi: "मध्यम", en: "Medium" }, growthPeriod: { hi: "80-110 दिन", en: "80-110 days" } },
        { name: "Cucumber", nameHindi: "खीरा", suitability: 88, benefits: [{ hi: "सब्जी के लिए", en: "For vegetables" }, { hi: "जल्दी तैयार", en: "Quick harvest" }, { hi: "अच्छी कीमत", en: "Good price" }], waterNeeds: { hi: "मध्यम", en: "Medium" }, growthPeriod: { hi: "45-60 दिन", en: "45-60 days" } },
        { name: "Muskmelon", nameHindi: "खरबूजा", suitability: 85, benefits: [{ hi: "गर्मियों में मांग", en: "Summer demand" }, { hi: "अच्छी आय", en: "Good income" }, { hi: "कम अवधि", en: "Short duration" }], waterNeeds: { hi: "मध्यम", en: "Medium" }, growthPeriod: { hi: "70-90 दिन", en: "70-90 days" } },
      ],
      "zaid-sandy": [
        { name: "Groundnut", nameHindi: "मूंगफली", suitability: 88, benefits: [{ hi: "तेल और खाने योग्य", en: "Edible and oil" }, { hi: "कम पानी", en: "Less water" }, { hi: "अच्छी कीमत", en: "Good price" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "90-120 दिन", en: "90-120 days" } },
        { name: "Moong", nameHindi: "मूंग", suitability: 90, benefits: [{ hi: "दाल उत्पादन", en: "Pulse production" }, { hi: "जल्दी तैयार", en: "Quick harvest" }, { hi: "मिट्टी सुधार", en: "Soil improvement" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "60-75 दिन", en: "60-75 days" } },
        { name: "Sesame", nameHindi: "तिल", suitability: 82, benefits: [{ hi: "तेल उत्पादन", en: "Oil production" }, { hi: "गर्मी सहनशील", en: "Heat tolerant" }, { hi: "कम लागत", en: "Low cost" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "80-95 दिन", en: "80-95 days" } },
      ],
    };

    const key = `${season}-${soilType}`;
    if (recommendations[key]) {
      return recommendations[key];
    }

    // Default recommendations based on season only
    const defaultBySeason: Record<string, CropRecommendation[]> = {
      kharif: [
        { name: "Rice", nameHindi: "धान", suitability: 85, benefits: [{ hi: "मुख्य खाद्य फसल", en: "Main food crop" }, { hi: "MSP उपलब्ध", en: "MSP available" }, { hi: "उच्च उपज", en: "High yield" }], waterNeeds: { hi: "उच्च", en: "High" }, growthPeriod: { hi: "120-150 दिन", en: "120-150 days" } },
        { name: "Maize", nameHindi: "मक्का", suitability: 82, benefits: [{ hi: "बहुउपयोगी", en: "Multi-purpose" }, { hi: "पशु चारा", en: "Animal fodder" }, { hi: "जल्दी तैयार", en: "Quick harvest" }], waterNeeds: { hi: "मध्यम", en: "Medium" }, growthPeriod: { hi: "90-120 दिन", en: "90-120 days" } },
        { name: "Groundnut", nameHindi: "मूंगफली", suitability: 80, benefits: [{ hi: "तेल उत्पादन", en: "Oil production" }, { hi: "कम पानी", en: "Less water" }, { hi: "नकदी फसल", en: "Cash crop" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "90-120 दिन", en: "90-120 days" } },
      ],
      rabi: [
        { name: "Wheat", nameHindi: "गेहूं", suitability: 90, benefits: [{ hi: "मुख्य खाद्य फसल", en: "Main food crop" }, { hi: "MSP गारंटी", en: "MSP guarantee" }, { hi: "भंडारण आसान", en: "Easy storage" }], waterNeeds: { hi: "मध्यम", en: "Medium" }, growthPeriod: { hi: "120-150 दिन", en: "120-150 days" } },
        { name: "Mustard", nameHindi: "सरसों", suitability: 85, benefits: [{ hi: "तेल उत्पादन", en: "Oil production" }, { hi: "कम सिंचाई", en: "Less irrigation" }, { hi: "अच्छी कीमत", en: "Good price" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "110-140 दिन", en: "110-140 days" } },
        { name: "Gram", nameHindi: "चना", suitability: 82, benefits: [{ hi: "दाल के लिए", en: "For pulses" }, { hi: "मिट्टी सुधार", en: "Soil improvement" }, { hi: "कम लागत", en: "Low cost" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "90-120 दिन", en: "90-120 days" } },
      ],
      zaid: [
        { name: "Moong", nameHindi: "मूंग", suitability: 88, benefits: [{ hi: "जल्दी तैयार", en: "Quick harvest" }, { hi: "दाल उत्पादन", en: "Pulse production" }, { hi: "गर्मी सहनशील", en: "Heat tolerant" }], waterNeeds: { hi: "कम", en: "Low" }, growthPeriod: { hi: "60-75 दिन", en: "60-75 days" } },
        { name: "Watermelon", nameHindi: "तरबूज", suitability: 85, benefits: [{ hi: "उच्च मांग", en: "High demand" }, { hi: "अच्छी आय", en: "Good income" }, { hi: "कम अवधि", en: "Short duration" }], waterNeeds: { hi: "मध्यम", en: "Medium" }, growthPeriod: { hi: "80-110 दिन", en: "80-110 days" } },
        { name: "Cucumber", nameHindi: "खीरा", suitability: 82, benefits: [{ hi: "सब्जी", en: "Vegetable" }, { hi: "जल्दी तैयार", en: "Quick harvest" }, { hi: "बाजार मांग", en: "Market demand" }], waterNeeds: { hi: "मध्यम", en: "Medium" }, growthPeriod: { hi: "45-60 दिन", en: "45-60 days" } },
      ],
    };

    return defaultBySeason[season] || defaultBySeason.kharif;
  };

  const handleSubmit = () => {
    if (!location || !soilType || !season) return;

    setIsLoading(true);
    setShowResults(false);

    setTimeout(() => {
      const crops = getCropRecommendations(location, soilType, season);
      setRecommendations(crops);
      setShowResults(true);
      setIsLoading(false);
    }, 1000);
  };

  const isFormValid = location && soilType && season;

  return (
    <section id="crop-recommendation" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">{t("cropForm.badge")}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("cropForm.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("cropForm.subtitle")}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Form Card */}
          <Card className="shadow-lg border-border/50 mb-8">
            <CardContent className="p-6 md:p-8">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* Location Select */}
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-foreground font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    {t("cropForm.state")}
                  </Label>
                  <Select value={location} onValueChange={setLocation}>
                    <SelectTrigger id="location" className="h-12">
                      <SelectValue placeholder={t("cropForm.selectState")} />
                    </SelectTrigger>
                    <SelectContent>
                      {LOCATIONS.map((loc) => (
                        <SelectItem key={loc.value} value={loc.value}>
                          {t(loc.labelKey)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Soil Type Select */}
                <div className="space-y-2">
                  <Label htmlFor="soil" className="text-foreground font-medium flex items-center gap-2">
                    <Leaf className="h-4 w-4 text-primary" />
                    {t("cropForm.soilType")}
                  </Label>
                  <Select value={soilType} onValueChange={setSoilType}>
                    <SelectTrigger id="soil" className="h-12">
                      <SelectValue placeholder={t("cropForm.selectSoil")} />
                    </SelectTrigger>
                    <SelectContent>
                      {SOIL_TYPES.map((soil) => (
                        <SelectItem key={soil.value} value={soil.value}>
                          {t(soil.labelKey)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Season Select */}
                <div className="space-y-2">
                  <Label htmlFor="season" className="text-foreground font-medium flex items-center gap-2">
                    <Sun className="h-4 w-4 text-primary" />
                    {t("cropForm.season")}
                  </Label>
                  <Select value={season} onValueChange={setSeason}>
                    <SelectTrigger id="season" className="h-12">
                      <SelectValue placeholder={t("cropForm.selectSeason")} />
                    </SelectTrigger>
                    <SelectContent>
                      {SEASONS.map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {t(s.labelKey)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="text-center">
                <Button
                  size="lg"
                  onClick={handleSubmit}
                  disabled={!isFormValid || isLoading}
                  className="px-8 py-6 text-lg font-semibold group"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-foreground mr-2" />
                      {t("cropForm.analyzing")}
                    </>
                  ) : (
                    <>
                      {t("cropForm.getRecommendations")}
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          {showResults && recommendations.length > 0 && (
            <div className="animate-fade-in">
              <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
                {t("cropForm.resultsTitle")}
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {recommendations.map((crop, index) => (
                  <Card
                    key={crop.name}
                    className="relative overflow-hidden border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {/* Suitability Badge */}
                    <div className="absolute top-4 right-4">
                      <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                        crop.suitability >= 90 
                          ? "bg-primary/20 text-primary" 
                          : crop.suitability >= 80 
                            ? "bg-secondary/20 text-secondary-foreground" 
                            : "bg-muted text-muted-foreground"
                      }`}>
                        {crop.suitability}% {t("cropForm.suitable")}
                      </div>
                    </div>

                    <CardContent className="p-6 pt-12">
                      {/* Crop Icon */}
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                        <Leaf className="h-8 w-8 text-primary" />
                      </div>

                      {/* Crop Name */}
                      <h4 className="text-xl font-bold text-foreground mb-1">
                        {language === "hi" ? crop.nameHindi : crop.name}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        {language === "hi" ? crop.name : crop.nameHindi}
                      </p>

                      {/* Details */}
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{t("cropForm.waterNeeds")}</span>
                          <span className="font-medium text-foreground">{crop.waterNeeds[language]}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{t("cropForm.duration")}</span>
                          <span className="font-medium text-foreground">{crop.growthPeriod[language]}</span>
                        </div>
                      </div>

                      {/* Benefits */}
                      <div className="border-t border-border pt-4">
                        <p className="text-sm font-medium text-foreground mb-2">{t("cropForm.benefits")}</p>
                        <ul className="space-y-1">
                          {crop.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Check className="h-3 w-3 text-primary shrink-0" />
                              {benefit[language]}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CropRecommendationForm;
