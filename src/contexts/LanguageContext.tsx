import { createContext, useContext, useState, ReactNode } from "react";

type Language = "hi" | "en";

interface Translations {
  [key: string]: {
    hi: string;
    en: string;
  };
}

export const translations: Translations = {
  // Navbar
  "nav.home": { hi: "होम", en: "Home" },
  "nav.services": { hi: "सेवाएं", en: "Services" },
  "nav.msp": { hi: "MSP जानकारी", en: "MSP Info" },
  "nav.schemes": { hi: "सरकारी योजनाएं", en: "Govt. Schemes" },
  "nav.contact": { hi: "संपर्क करें", en: "Contact Us" },
  "nav.cta": { hi: "अभी शुरू करें", en: "Get Started" },
  "brand.name": { hi: "किसान", en: "Kisan" },
  "brand.tagline": { hi: "सहायक", en: "Sahayak" },

  // Hero
  "hero.badge": { hi: "भारतीय किसानों के लिए आधुनिक तकनीक", en: "Modern Technology for Indian Farmers" },
  "hero.title1": { hi: "सही जानकारी,", en: "Right Information," },
  "hero.title2": { hi: "सही समय पर", en: "Right Time" },
  "hero.subtitle": { 
    hi: "फसल सिफारिश, बीमारी पहचान, MSP दरें और सरकारी योजनाओं की पूरी जानकारी - सब कुछ एक ही जगह पर। अपनी खेती को बनाएं और भी बेहतर।", 
    en: "Crop recommendations, disease detection, MSP rates, and government schemes information - all in one place. Make your farming even better." 
  },
  "hero.cta.start": { hi: "अभी शुरू करें", en: "Get Started" },
  "hero.cta.learn": { hi: "और जानें", en: "Learn More" },
  "hero.stats.crops": { hi: "फसलों की जानकारी", en: "Crop Information" },
  "hero.stats.diseases": { hi: "बीमारियों की पहचान", en: "Disease Detection" },
  "hero.stats.schemes": { hi: "सरकारी योजनाएं", en: "Govt. Schemes" },

  // Services
  "services.badge": { hi: "हमारी सेवाएं", en: "Our Services" },
  "services.title1": { hi: "किसानों के लिए", en: "For Farmers" },
  "services.title2": { hi: "तीन प्रमुख सेवाएं", en: "Three Key Services" },
  "services.subtitle": { hi: "आधुनिक तकनीक का उपयोग करके अपनी खेती को और भी बेहतर बनाएं", en: "Use modern technology to make your farming even better" },
  "services.crop.title": { hi: "फसल सिफारिश", en: "Crop Recommendation" },
  "services.crop.desc": { hi: "अपनी मिट्टी, जलवायु और क्षेत्र के अनुसार सबसे अच्छी फसल की सिफारिश पाएं।", en: "Get the best crop recommendations based on your soil, climate, and region." },
  "services.crop.f1": { hi: "मिट्टी परीक्षण आधारित सुझाव", en: "Soil test-based suggestions" },
  "services.crop.f2": { hi: "मौसम अनुसार फसल चयन", en: "Season-based crop selection" },
  "services.crop.f3": { hi: "उपज अनुमान और लाभ कैलकुलेटर", en: "Yield estimation and profit calculator" },
  "services.crop.f4": { hi: "बीज और खाद की जानकारी", en: "Seed and fertilizer information" },
  "services.disease.title": { hi: "फसल रोग पहचान", en: "Crop Disease Detection" },
  "services.disease.desc": { hi: "फोटो अपलोड करें और तुरंत जानें कि आपकी फसल को क्या बीमारी है और उसका इलाज क्या है।", en: "Upload a photo and instantly know what disease your crop has and how to treat it." },
  "services.disease.f1": { hi: "AI आधारित रोग पहचान", en: "AI-based disease detection" },
  "services.disease.f2": { hi: "तुरंत उपचार सुझाव", en: "Instant treatment suggestions" },
  "services.disease.f3": { hi: "कीटनाशक और दवाइयों की जानकारी", en: "Pesticide and medicine info" },
  "services.disease.f4": { hi: "रोकथाम के टिप्स", en: "Prevention tips" },
  "services.msp.title": { hi: "MSP और सरकारी योजनाएं", en: "MSP & Govt. Schemes" },
  "services.msp.desc": { hi: "न्यूनतम समर्थन मूल्य और सभी सरकारी योजनाओं की ताजा जानकारी एक जगह पाएं।", en: "Get the latest MSP rates and government scheme information in one place." },
  "services.msp.f1": { hi: "ताजा MSP दरें", en: "Latest MSP rates" },
  "services.msp.f2": { hi: "PM-KISAN योजना", en: "PM-KISAN scheme" },
  "services.msp.f3": { hi: "फसल बीमा योजना", en: "Crop insurance scheme" },
  "services.msp.f4": { hi: "सब्सिडी और अनुदान", en: "Subsidies and grants" },
  "services.viewInfo": { hi: "जानकारी देखें", en: "View Info" },
  "services.popular": { hi: "लोकप्रिय", en: "Popular" },

  // MSP Section
  "msp.badge": { hi: "MSP दरें 2025-26", en: "MSP Rates 2025-26" },
  "msp.title1": { hi: "न्यूनतम समर्थन मूल्य", en: "Minimum Support Price" },
  "msp.title2": { hi: "(MSP)", en: "(MSP)" },
  "msp.subtitle": { hi: "सरकार द्वारा घोषित ताजा MSP दरें देखें। यह सुनिश्चित करता है कि किसानों को उनकी फसल का उचित मूल्य मिले।", en: "View the latest MSP rates announced by the government. This ensures farmers get fair prices for their crops." },
  "msp.updated": { hi: "अपडेटेड: जनवरी 2026", en: "Updated: January 2026" },
  "msp.season": { hi: "रबी सीजन", en: "Rabi Season" },
  "msp.viewAll": { hi: "सभी फसलों की MSP देखें", en: "View All Crops MSP" },
  "msp.tableTitle": { hi: "प्रमुख फसलों की MSP", en: "MSP of Major Crops" },
  "msp.perQuintal": { hi: "प्रति क्विंटल", en: "per quintal" },
  "msp.wheat": { hi: "गेहूं", en: "Wheat" },
  "msp.paddy": { hi: "धान (सामान्य)", en: "Paddy (Common)" },
  "msp.maize": { hi: "मक्का", en: "Maize" },
  "msp.gram": { hi: "चना", en: "Gram" },
  "msp.mustard": { hi: "सरसों", en: "Mustard" },
  "msp.soybean": { hi: "सोयाबीन", en: "Soybean" },

  // Schemes Section
  "schemes.badge": { hi: "सरकारी योजनाएं", en: "Government Schemes" },
  "schemes.title1": { hi: "किसानों के लिए", en: "For Farmers" },
  "schemes.title2": { hi: "प्रमुख योजनाएं", en: "Key Schemes" },
  "schemes.subtitle": { hi: "सरकार की विभिन्न योजनाओं का लाभ उठाएं और अपनी खेती को आर्थिक रूप से मजबूत बनाएं", en: "Benefit from various government schemes and make your farming financially strong" },
  "schemes.viewAll": { hi: "सभी योजनाएं देखें", en: "View All Schemes" },
  "schemes.learnMore": { hi: "विस्तार से जानें", en: "Learn More" },
  "schemes.pmkisan.title": { hi: "PM-KISAN सम्मान निधि", en: "PM-KISAN Samman Nidhi" },
  "schemes.pmkisan.desc": { hi: "हर साल ₹6,000 सीधे बैंक खाते में", en: "₹6,000 per year directly to bank account" },
  "schemes.pmkisan.b1": { hi: "₹2,000 की 3 किस्तें", en: "3 installments of ₹2,000" },
  "schemes.pmkisan.b2": { hi: "सीधा बैंक ट्रांसफर", en: "Direct bank transfer" },
  "schemes.pmkisan.b3": { hi: "ऑनलाइन आवेदन", en: "Online application" },
  "schemes.insurance.title": { hi: "प्रधानमंत्री फसल बीमा योजना", en: "PM Crop Insurance Scheme" },
  "schemes.insurance.desc": { hi: "फसल नुकसान पर पूर्ण सुरक्षा", en: "Complete protection on crop loss" },
  "schemes.insurance.b1": { hi: "कम प्रीमियम", en: "Low premium" },
  "schemes.insurance.b2": { hi: "प्राकृतिक आपदा कवर", en: "Natural disaster cover" },
  "schemes.insurance.b3": { hi: "त्वरित क्लेम", en: "Quick claim" },
  "schemes.equipment.title": { hi: "कृषि यंत्र सब्सिडी", en: "Farm Equipment Subsidy" },
  "schemes.equipment.desc": { hi: "ट्रैक्टर और उपकरणों पर 50% तक सब्सिडी", en: "Up to 50% subsidy on tractors and equipment" },
  "schemes.equipment.b1": { hi: "ट्रैक्टर सब्सिडी", en: "Tractor subsidy" },
  "schemes.equipment.b2": { hi: "कृषि उपकरण", en: "Farm equipment" },
  "schemes.equipment.b3": { hi: "सोलर पंप योजना", en: "Solar pump scheme" },
  "schemes.kcc.title": { hi: "किसान क्रेडिट कार्ड", en: "Kisan Credit Card" },
  "schemes.kcc.desc": { hi: "कम ब्याज दर पर आसान ऋण", en: "Easy loan at low interest rate" },
  "schemes.kcc.b1": { hi: "4% ब्याज दर", en: "4% interest rate" },
  "schemes.kcc.b2": { hi: "₹3 लाख तक ऋण", en: "Loan up to ₹3 lakh" },
  "schemes.kcc.b3": { hi: "सरल प्रक्रिया", en: "Simple process" },

  // Disease Detection
  "disease.badge": { hi: "AI-Powered Disease Detection", en: "AI-Powered Disease Detection" },
  "disease.title1": { hi: "फसल रोग", en: "Crop Disease" },
  "disease.title2": { hi: "पहचान प्रणाली", en: "Detection System" },
  "disease.subtitle": { hi: "अपनी फसल की तस्वीर अपलोड करें और AI की मदद से तुरंत बीमारी की पहचान और उपचार पाएं", en: "Upload your crop photo and get instant disease identification and treatment with AI assistance" },
  "disease.uploadTitle": { hi: "तस्वीर अपलोड करें", en: "Upload Image" },
  "disease.uploadDesc": { hi: "अपनी फसल की प्रभावित पत्तियों या पौधे की तस्वीर अपलोड करें", en: "Upload a photo of affected leaves or plant parts" },
  "disease.selectImage": { hi: "तस्वीर चुनें", en: "Select Image" },
  "disease.formats": { hi: "समर्थित प्रारूप: JPG, PNG, WEBP (अधिकतम 10MB)", en: "Supported formats: JPG, PNG, WEBP (max 10MB)" },
  "disease.analyzing": { hi: "विश्लेषण हो रहा है...", en: "Analyzing..." },
  "disease.analyzeButton": { hi: "बीमारी की पहचान करें", en: "Detect Disease" },
  "disease.resultTitle": { hi: "विश्लेषण परिणाम", en: "Analysis Result" },
  "disease.disclaimer": { hi: "यह AI आधारित सुझाव है। गंभीर समस्याओं के लिए कृपया कृषि विशेषज्ञ से सलाह लें।", en: "This is an AI-based suggestion. For serious issues, please consult an agricultural expert." },
  "disease.analyzeAnother": { hi: "दूसरी तस्वीर का विश्लेषण करें", en: "Analyze Another Image" },

  // Footer
  "footer.tagline": { hi: "भारतीय किसानों के लिए आधुनिक तकनीक का साथी। सही जानकारी, सही समय पर।", en: "A modern technology companion for Indian farmers. Right information, right time." },
  "footer.quickLinks": { hi: "त्वरित लिंक", en: "Quick Links" },
  "footer.resources": { hi: "संसाधन", en: "Resources" },
  "footer.contact": { hi: "संपर्क करें", en: "Contact Us" },
  "footer.helpline": { hi: "हेल्पलाइन", en: "Helpline" },
  "footer.email": { hi: "ईमेल", en: "Email" },
  "footer.address": { hi: "पता", en: "Address" },
  "footer.addressValue": { hi: "कृषि भवन, नई दिल्ली", en: "Krishi Bhawan, New Delhi" },
  "footer.copyright": { hi: "© 2026 किसान सहायक. सर्वाधिकार सुरक्षित।", en: "© 2026 Kisan Sahayak. All rights reserved." },
  "footer.privacy": { hi: "गोपनीयता नीति", en: "Privacy Policy" },
  "footer.terms": { hi: "नियम और शर्तें", en: "Terms & Conditions" },
  "footer.cropRec": { hi: "फसल सिफारिश", en: "Crop Recommendation" },
  "footer.diseaseId": { hi: "रोग पहचान", en: "Disease Detection" },
  "footer.mspRates": { hi: "MSP दरें", en: "MSP Rates" },
  "footer.govtSchemes": { hi: "सरकारी योजनाएं", en: "Govt. Schemes" },
  "footer.farmingGuide": { hi: "खेती गाइड", en: "Farming Guide" },
  "footer.weather": { hi: "मौसम जानकारी", en: "Weather Info" },
  "footer.marketRates": { hi: "बाजार भाव", en: "Market Rates" },
  "footer.faq": { hi: "FAQ", en: "FAQ" },

  // Crop Recommendation Form
  "cropForm.badge": { hi: "AI-Powered Recommendations", en: "AI-Powered Recommendations" },
  "cropForm.title": { hi: "फसल सिफारिश प्रणाली", en: "Crop Recommendation System" },
  "cropForm.subtitle": { hi: "अपनी जमीन की जानकारी दें और पाएं सबसे उपयुक्त फसलों की सिफारिश", en: "Enter your land details and get the most suitable crop recommendations" },
  "cropForm.state": { hi: "आपका राज्य", en: "Your State" },
  "cropForm.selectState": { hi: "राज्य चुनें", en: "Select State" },
  "cropForm.soilType": { hi: "मिट्टी का प्रकार", en: "Soil Type" },
  "cropForm.selectSoil": { hi: "मिट्टी चुनें", en: "Select Soil" },
  "cropForm.season": { hi: "फसल का मौसम", en: "Crop Season" },
  "cropForm.selectSeason": { hi: "मौसम चुनें", en: "Select Season" },
  "cropForm.analyzing": { hi: "विश्लेषण हो रहा है...", en: "Analyzing..." },
  "cropForm.getRecommendations": { hi: "फसल सिफारिश पाएं", en: "Get Crop Recommendations" },
  "cropForm.resultsTitle": { hi: "आपके लिए सिफारिश की गई फसलें", en: "Recommended Crops for You" },
  "cropForm.suitable": { hi: "उपयुक्त", en: "Suitable" },
  "cropForm.waterNeeds": { hi: "पानी की जरूरत:", en: "Water Needs:" },
  "cropForm.duration": { hi: "समय अवधि:", en: "Duration:" },
  "cropForm.benefits": { hi: "फायदे:", en: "Benefits:" },

  // States
  "state.punjab": { hi: "पंजाब", en: "Punjab" },
  "state.haryana": { hi: "हरियाणा", en: "Haryana" },
  "state.up": { hi: "उत्तर प्रदेश", en: "Uttar Pradesh" },
  "state.mp": { hi: "मध्य प्रदेश", en: "Madhya Pradesh" },
  "state.rajasthan": { hi: "राजस्थान", en: "Rajasthan" },
  "state.gujarat": { hi: "गुजरात", en: "Gujarat" },
  "state.maharashtra": { hi: "महाराष्ट्र", en: "Maharashtra" },
  "state.karnataka": { hi: "कर्नाटक", en: "Karnataka" },
  "state.ap": { hi: "आंध्र प्रदेश", en: "Andhra Pradesh" },
  "state.tn": { hi: "तमिल नाडु", en: "Tamil Nadu" },
  "state.wb": { hi: "पश्चिम बंगाल", en: "West Bengal" },
  "state.bihar": { hi: "बिहार", en: "Bihar" },

  // Soil Types
  "soil.alluvial": { hi: "जलोढ़ मिट्टी (Alluvial)", en: "Alluvial Soil" },
  "soil.black": { hi: "काली मिट्टी (Black Soil)", en: "Black Soil" },
  "soil.red": { hi: "लाल मिट्टी (Red Soil)", en: "Red Soil" },
  "soil.laterite": { hi: "लैटेराइट मिट्टी (Laterite)", en: "Laterite Soil" },
  "soil.sandy": { hi: "रेतीली मिट्टी (Sandy)", en: "Sandy Soil" },
  "soil.clay": { hi: "चिकनी मिट्टी (Clay)", en: "Clay Soil" },
  "soil.loamy": { hi: "दोमट मिट्टी (Loamy)", en: "Loamy Soil" },

  // Seasons
  "season.kharif": { hi: "खरीफ (मानसून - जून से अक्टूबर)", en: "Kharif (Monsoon - June to October)" },
  "season.rabi": { hi: "रबी (सर्दी - नवंबर से मार्च)", en: "Rabi (Winter - November to March)" },
  "season.zaid": { hi: "जायद (गर्मी - मार्च से जून)", en: "Zaid (Summer - March to June)" },

  // Crop details
  "water.high": { hi: "उच्च", en: "High" },
  "water.medium": { hi: "मध्यम", en: "Medium" },
  "water.low": { hi: "कम", en: "Low" },

  // Theme
  "theme.light": { hi: "लाइट मोड", en: "Light Mode" },
  "theme.dark": { hi: "डार्क मोड", en: "Dark Mode" },
  "theme.system": { hi: "सिस्टम", en: "System" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("kisan-language");
    return (saved as Language) || "hi";
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("kisan-language", lang);
  };

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation missing for key: ${key}`);
      return key;
    }
    return translation[language];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
