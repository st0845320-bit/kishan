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

const LOCATIONS = [
  { value: "punjab", label: "पंजाब" },
  { value: "haryana", label: "हरियाणा" },
  { value: "uttar-pradesh", label: "उत्तर प्रदेश" },
  { value: "madhya-pradesh", label: "मध्य प्रदेश" },
  { value: "rajasthan", label: "राजस्थान" },
  { value: "gujarat", label: "गुजरात" },
  { value: "maharashtra", label: "महाराष्ट्र" },
  { value: "karnataka", label: "कर्नाटक" },
  { value: "andhra-pradesh", label: "आंध्र प्रदेश" },
  { value: "tamil-nadu", label: "तमिल नाडु" },
  { value: "west-bengal", label: "पश्चिम बंगाल" },
  { value: "bihar", label: "बिहार" },
];

const SOIL_TYPES = [
  { value: "alluvial", label: "जलोढ़ मिट्टी (Alluvial)" },
  { value: "black", label: "काली मिट्टी (Black Soil)" },
  { value: "red", label: "लाल मिट्टी (Red Soil)" },
  { value: "laterite", label: "लैटेराइट मिट्टी (Laterite)" },
  { value: "sandy", label: "रेतीली मिट्टी (Sandy)" },
  { value: "clay", label: "चिकनी मिट्टी (Clay)" },
  { value: "loamy", label: "दोमट मिट्टी (Loamy)" },
];

const SEASONS = [
  { value: "kharif", label: "खरीफ (मानसून - जून से अक्टूबर)" },
  { value: "rabi", label: "रबी (सर्दी - नवंबर से मार्च)" },
  { value: "zaid", label: "जायद (गर्मी - मार्च से जून)" },
];

interface CropRecommendation {
  name: string;
  nameHindi: string;
  suitability: number;
  benefits: string[];
  waterNeeds: string;
  growthPeriod: string;
}

// Crop recommendation logic based on inputs
const getCropRecommendations = (
  location: string,
  soilType: string,
  season: string
): CropRecommendation[] => {
  const recommendations: Record<string, CropRecommendation[]> = {
    "kharif-alluvial": [
      { name: "Rice", nameHindi: "धान", suitability: 95, benefits: ["उच्च उपज", "बाजार में अच्छी मांग", "MSP उपलब्ध"], waterNeeds: "उच्च", growthPeriod: "120-150 दिन" },
      { name: "Maize", nameHindi: "मक्का", suitability: 88, benefits: ["कम पानी", "पशु चारे के लिए उपयुक्त", "जल्दी तैयार"], waterNeeds: "मध्यम", growthPeriod: "90-120 दिन" },
      { name: "Sugarcane", nameHindi: "गन्ना", suitability: 85, benefits: ["लंबी अवधि की फसल", "अच्छी आय", "बहुउपयोगी"], waterNeeds: "उच्च", growthPeriod: "12-18 महीने" },
    ],
    "kharif-black": [
      { name: "Cotton", nameHindi: "कपास", suitability: 92, benefits: ["नकदी फसल", "निर्यात योग्य", "MSP उपलब्ध"], waterNeeds: "मध्यम", growthPeriod: "150-180 दिन" },
      { name: "Soybean", nameHindi: "सोयाबीन", suitability: 90, benefits: ["प्रोटीन से भरपूर", "तेल उत्पादन", "मिट्टी सुधार"], waterNeeds: "कम", growthPeriod: "90-120 दिन" },
      { name: "Sorghum", nameHindi: "ज्वार", suitability: 85, benefits: ["सूखा सहनशील", "पशु चारा", "कम लागत"], waterNeeds: "कम", growthPeriod: "100-120 दिन" },
    ],
    "rabi-alluvial": [
      { name: "Wheat", nameHindi: "गेहूं", suitability: 96, benefits: ["मुख्य खाद्य फसल", "MSP गारंटी", "भंडारण आसान"], waterNeeds: "मध्यम", growthPeriod: "120-150 दिन" },
      { name: "Mustard", nameHindi: "सरसों", suitability: 88, benefits: ["तेल उत्पादन", "कम पानी", "अच्छी कीमत"], waterNeeds: "कम", growthPeriod: "110-140 दिन" },
      { name: "Gram", nameHindi: "चना", suitability: 85, benefits: ["दाल के लिए", "नाइट्रोजन स्थिरीकरण", "कम सिंचाई"], waterNeeds: "कम", growthPeriod: "90-120 दिन" },
    ],
    "rabi-black": [
      { name: "Wheat", nameHindi: "गेहूं", suitability: 90, benefits: ["मुख्य खाद्य फसल", "MSP गारंटी", "भंडारण आसान"], waterNeeds: "मध्यम", growthPeriod: "120-150 दिन" },
      { name: "Chickpea", nameHindi: "चना", suitability: 92, benefits: ["दाल उत्पादन", "मिट्टी सुधार", "कम लागत"], waterNeeds: "कम", growthPeriod: "90-120 दिन" },
      { name: "Safflower", nameHindi: "कुसुम", suitability: 80, benefits: ["तेल उत्पादन", "सूखा सहनशील", "औषधीय उपयोग"], waterNeeds: "कम", growthPeriod: "120-150 दिन" },
    ],
    "zaid-alluvial": [
      { name: "Watermelon", nameHindi: "तरबूज", suitability: 90, benefits: ["जल्दी आय", "उच्च मांग", "कम अवधि"], waterNeeds: "मध्यम", growthPeriod: "80-110 दिन" },
      { name: "Cucumber", nameHindi: "खीरा", suitability: 88, benefits: ["सब्जी के लिए", "जल्दी तैयार", "अच्छी कीमत"], waterNeeds: "मध्यम", growthPeriod: "45-60 दिन" },
      { name: "Muskmelon", nameHindi: "खरबूजा", suitability: 85, benefits: ["गर्मियों में मांग", "अच्छी आय", "कम अवधि"], waterNeeds: "मध्यम", growthPeriod: "70-90 दिन" },
    ],
    "zaid-sandy": [
      { name: "Groundnut", nameHindi: "मूंगफली", suitability: 88, benefits: ["तेल और खाने योग्य", "कम पानी", "अच्छी कीमत"], waterNeeds: "कम", growthPeriod: "90-120 दिन" },
      { name: "Moong", nameHindi: "मूंग", suitability: 90, benefits: ["दाल उत्पादन", "जल्दी तैयार", "मिट्टी सुधार"], waterNeeds: "कम", growthPeriod: "60-75 दिन" },
      { name: "Sesame", nameHindi: "तिल", suitability: 82, benefits: ["तेल उत्पादन", "गर्मी सहनशील", "कम लागत"], waterNeeds: "कम", growthPeriod: "80-95 दिन" },
    ],
  };

  // Try to find specific combination, fallback to general recommendations
  const key = `${season}-${soilType}`;
  if (recommendations[key]) {
    return recommendations[key];
  }

  // Default recommendations based on season only
  const defaultBySeason: Record<string, CropRecommendation[]> = {
    kharif: [
      { name: "Rice", nameHindi: "धान", suitability: 85, benefits: ["मुख्य खाद्य फसल", "MSP उपलब्ध", "उच्च उपज"], waterNeeds: "उच्च", growthPeriod: "120-150 दिन" },
      { name: "Maize", nameHindi: "मक्का", suitability: 82, benefits: ["बहुउपयोगी", "पशु चारा", "जल्दी तैयार"], waterNeeds: "मध्यम", growthPeriod: "90-120 दिन" },
      { name: "Groundnut", nameHindi: "मूंगफली", suitability: 80, benefits: ["तेल उत्पादन", "कम पानी", "नकदी फसल"], waterNeeds: "कम", growthPeriod: "90-120 दिन" },
    ],
    rabi: [
      { name: "Wheat", nameHindi: "गेहूं", suitability: 90, benefits: ["मुख्य खाद्य फसल", "MSP गारंटी", "भंडारण आसान"], waterNeeds: "मध्यम", growthPeriod: "120-150 दिन" },
      { name: "Mustard", nameHindi: "सरसों", suitability: 85, benefits: ["तेल उत्पादन", "कम सिंचाई", "अच्छी कीमत"], waterNeeds: "कम", growthPeriod: "110-140 दिन" },
      { name: "Gram", nameHindi: "चना", suitability: 82, benefits: ["दाल के लिए", "मिट्टी सुधार", "कम लागत"], waterNeeds: "कम", growthPeriod: "90-120 दिन" },
    ],
    zaid: [
      { name: "Moong", nameHindi: "मूंग", suitability: 88, benefits: ["जल्दी तैयार", "दाल उत्पादन", "गर्मी सहनशील"], waterNeeds: "कम", growthPeriod: "60-75 दिन" },
      { name: "Watermelon", nameHindi: "तरबूज", suitability: 85, benefits: ["उच्च मांग", "अच्छी आय", "कम अवधि"], waterNeeds: "मध्यम", growthPeriod: "80-110 दिन" },
      { name: "Cucumber", nameHindi: "खीरा", suitability: 82, benefits: ["सब्जी", "जल्दी तैयार", "बाजार मांग"], waterNeeds: "मध्यम", growthPeriod: "45-60 दिन" },
    ],
  };

  return defaultBySeason[season] || defaultBySeason.kharif;
};

const CropRecommendationForm = () => {
  const [location, setLocation] = useState("");
  const [soilType, setSoilType] = useState("");
  const [season, setSeason] = useState("");
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    if (!location || !soilType || !season) return;

    setIsLoading(true);
    setShowResults(false);

    // Simulate API call delay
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
            <span className="text-sm font-medium">AI-Powered Recommendations</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            फसल सिफारिश प्रणाली
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            अपनी जमीन की जानकारी दें और पाएं सबसे उपयुक्त फसलों की सिफारिश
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
                    आपका राज्य
                  </Label>
                  <Select value={location} onValueChange={setLocation}>
                    <SelectTrigger id="location" className="h-12">
                      <SelectValue placeholder="राज्य चुनें" />
                    </SelectTrigger>
                    <SelectContent>
                      {LOCATIONS.map((loc) => (
                        <SelectItem key={loc.value} value={loc.value}>
                          {loc.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Soil Type Select */}
                <div className="space-y-2">
                  <Label htmlFor="soil" className="text-foreground font-medium flex items-center gap-2">
                    <Leaf className="h-4 w-4 text-primary" />
                    मिट्टी का प्रकार
                  </Label>
                  <Select value={soilType} onValueChange={setSoilType}>
                    <SelectTrigger id="soil" className="h-12">
                      <SelectValue placeholder="मिट्टी चुनें" />
                    </SelectTrigger>
                    <SelectContent>
                      {SOIL_TYPES.map((soil) => (
                        <SelectItem key={soil.value} value={soil.value}>
                          {soil.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Season Select */}
                <div className="space-y-2">
                  <Label htmlFor="season" className="text-foreground font-medium flex items-center gap-2">
                    <Sun className="h-4 w-4 text-primary" />
                    फसल का मौसम
                  </Label>
                  <Select value={season} onValueChange={setSeason}>
                    <SelectTrigger id="season" className="h-12">
                      <SelectValue placeholder="मौसम चुनें" />
                    </SelectTrigger>
                    <SelectContent>
                      {SEASONS.map((s) => (
                        <SelectItem key={s.value} value={s.value}>
                          {s.label}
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
                      विश्लेषण हो रहा है...
                    </>
                  ) : (
                    <>
                      फसल सिफारिश पाएं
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
                आपके लिए सिफारिश की गई फसलें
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
                        {crop.suitability}% उपयुक्त
                      </div>
                    </div>

                    <CardContent className="p-6 pt-12">
                      {/* Crop Icon */}
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                        <Leaf className="h-8 w-8 text-primary" />
                      </div>

                      {/* Crop Name */}
                      <h4 className="text-xl font-bold text-foreground mb-1">
                        {crop.nameHindi}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-4">{crop.name}</p>

                      {/* Details */}
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">पानी की जरूरत:</span>
                          <span className="font-medium text-foreground">{crop.waterNeeds}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">समय अवधि:</span>
                          <span className="font-medium text-foreground">{crop.growthPeriod}</span>
                        </div>
                      </div>

                      {/* Benefits */}
                      <div className="border-t border-border pt-4">
                        <p className="text-sm font-medium text-foreground mb-2">फायदे:</p>
                        <ul className="space-y-1">
                          {crop.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Check className="h-4 w-4 text-primary flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Additional Tips */}
              <Card className="mt-8 bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    किसान टिप्स
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    • बुवाई से पहले मिट्टी की जांच जरूर करवाएं<br />
                    • स्थानीय कृषि विभाग से बीज की गुणवत्ता सुनिश्चित करें<br />
                    • फसल बीमा योजना का लाभ जरूर लें
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CropRecommendationForm;
