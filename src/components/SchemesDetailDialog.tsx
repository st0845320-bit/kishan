import { FileText, Shield, Wallet, Tractor, CheckCircle, ExternalLink, Users, Calendar, Phone, Globe } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface SchemesDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SchemesDetailDialog = ({ open, onOpenChange }: SchemesDetailDialogProps) => {
  const { language } = useLanguage();

  const schemes = [
    {
      id: "pmkisan",
      icon: Wallet,
      title: { hi: "PM-KISAN सम्मान निधि", en: "PM-KISAN Samman Nidhi" },
      description: { 
        hi: "प्रधानमंत्री किसान सम्मान निधि योजना के तहत सभी भूमिधारक किसान परिवारों को ₹6,000 प्रति वर्ष की आय सहायता प्रदान की जाती है।", 
        en: "Under PM-KISAN, all landholding farmer families receive income support of ₹6,000 per year." 
      },
      benefits: [
        { hi: "₹2,000 की 3 किस्तें प्रति वर्ष", en: "3 installments of ₹2,000 per year" },
        { hi: "सीधा बैंक खाते में ट्रांसफर", en: "Direct transfer to bank account" },
        { hi: "कोई आय सीमा नहीं", en: "No income limit" },
        { hi: "ऑनलाइन आवेदन सुविधा", en: "Online application facility" },
      ],
      eligibility: [
        { hi: "सभी भूमिधारक किसान परिवार", en: "All landholding farmer families" },
        { hi: "आधार कार्ड अनिवार्य", en: "Aadhaar card mandatory" },
        { hi: "बैंक खाता आवश्यक", en: "Bank account required" },
      ],
      documents: [
        { hi: "आधार कार्ड", en: "Aadhaar Card" },
        { hi: "भूमि स्वामित्व दस्तावेज", en: "Land ownership documents" },
        { hi: "बैंक पासबुक", en: "Bank passbook" },
        { hi: "मोबाइल नंबर", en: "Mobile number" },
      ],
      website: "https://pmkisan.gov.in",
      helpline: "155261"
    },
    {
      id: "pmfby",
      icon: Shield,
      title: { hi: "प्रधानमंत्री फसल बीमा योजना", en: "PM Fasal Bima Yojana (PMFBY)" },
      description: { 
        hi: "यह योजना किसानों को प्राकृतिक आपदाओं, कीट और रोगों से फसल नुकसान के खिलाफ व्यापक बीमा कवरेज प्रदान करती है।", 
        en: "This scheme provides comprehensive insurance coverage to farmers against crop loss due to natural calamities, pests and diseases." 
      },
      benefits: [
        { hi: "खरीफ फसलों के लिए 2% प्रीमियम", en: "2% premium for Kharif crops" },
        { hi: "रबी फसलों के लिए 1.5% प्रीमियम", en: "1.5% premium for Rabi crops" },
        { hi: "बागवानी/वाणिज्यिक फसलों के लिए 5%", en: "5% for Horticultural/Commercial crops" },
        { hi: "शेष प्रीमियम सरकार द्वारा भुगतान", en: "Remaining premium paid by government" },
      ],
      eligibility: [
        { hi: "सभी किसान (ऋणी और गैर-ऋणी)", en: "All farmers (loanee and non-loanee)" },
        { hi: "बटाईदार और किरायेदार किसान भी शामिल", en: "Sharecroppers and tenant farmers included" },
      ],
      documents: [
        { hi: "आधार कार्ड", en: "Aadhaar Card" },
        { hi: "भूमि रिकॉर्ड (खसरा/खतौनी)", en: "Land records (Khasra/Khatauni)" },
        { hi: "बैंक खाता विवरण", en: "Bank account details" },
        { hi: "बुवाई प्रमाण पत्र", en: "Sowing certificate" },
      ],
      website: "https://pmfby.gov.in",
      helpline: "1800-180-1551"
    },
    {
      id: "smam",
      icon: Tractor,
      title: { hi: "कृषि यंत्रीकरण पर सब-मिशन (SMAM)", en: "Sub-Mission on Agricultural Mechanization (SMAM)" },
      description: { 
        hi: "इस योजना के तहत किसानों को ट्रैक्टर, कृषि उपकरण और मशीनरी पर 40-50% तक सब्सिडी प्रदान की जाती है।", 
        en: "Under this scheme, farmers are provided 40-50% subsidy on tractors, farm equipment and machinery." 
      },
      benefits: [
        { hi: "ट्रैक्टर पर 25-50% सब्सिडी", en: "25-50% subsidy on tractors" },
        { hi: "कृषि उपकरणों पर 40-50% सब्सिडी", en: "40-50% subsidy on farm equipment" },
        { hi: "कस्टम हायरिंग सेंटर स्थापना में सहायता", en: "Support for Custom Hiring Centers" },
        { hi: "हाई-टेक हब स्थापना में सहायता", en: "Support for Hi-Tech Hub establishment" },
      ],
      eligibility: [
        { hi: "सभी किसान पात्र", en: "All farmers eligible" },
        { hi: "SC/ST/महिला किसानों को अधिक सब्सिडी", en: "Higher subsidy for SC/ST/Women farmers" },
        { hi: "FPO और SHG भी पात्र", en: "FPOs and SHGs also eligible" },
      ],
      documents: [
        { hi: "आधार कार्ड", en: "Aadhaar Card" },
        { hi: "भूमि दस्तावेज", en: "Land documents" },
        { hi: "जाति प्रमाण पत्र (यदि लागू)", en: "Caste certificate (if applicable)" },
        { hi: "बैंक खाता", en: "Bank account" },
      ],
      website: "https://agrimachinery.nic.in",
      helpline: "1800-180-1551"
    },
    {
      id: "kcc",
      icon: FileText,
      title: { hi: "किसान क्रेडिट कार्ड (KCC)", en: "Kisan Credit Card (KCC)" },
      description: { 
        hi: "KCC किसानों को उनकी कृषि और अन्य जरूरतों के लिए समय पर और पर्याप्त ऋण प्रदान करता है।", 
        en: "KCC provides timely and adequate credit to farmers for their agricultural and other needs." 
      },
      benefits: [
        { hi: "₹3 लाख तक का ऋण 4% ब्याज पर", en: "Loan up to ₹3 lakh at 4% interest" },
        { hi: "समय पर भुगतान पर 3% अतिरिक्त छूट", en: "Additional 3% rebate on timely payment" },
        { hi: "फसल बीमा कवरेज", en: "Crop insurance coverage" },
        { hi: "व्यक्तिगत दुर्घटना बीमा", en: "Personal accident insurance" },
      ],
      eligibility: [
        { hi: "सभी किसान (स्वामी, पट्टेदार, मौखिक)", en: "All farmers (owner, tenant, oral lessee)" },
        { hi: "SHG और JLG के किसान", en: "Farmers of SHGs and JLGs" },
        { hi: "मत्स्य पालक और पशुपालक", en: "Fishermen and animal husbandry farmers" },
      ],
      documents: [
        { hi: "आधार कार्ड और पैन कार्ड", en: "Aadhaar and PAN Card" },
        { hi: "भूमि रिकॉर्ड", en: "Land records" },
        { hi: "पासपोर्ट साइज फोटो", en: "Passport size photo" },
        { hi: "आवेदन पत्र", en: "Application form" },
      ],
      website: "https://www.nabard.org",
      helpline: "1800-419-8800"
    },
    {
      id: "pmkmy",
      icon: Users,
      title: { hi: "प्रधानमंत्री किसान मानधन योजना", en: "PM Kisan Maandhan Yojana" },
      description: { 
        hi: "यह योजना छोटे और सीमांत किसानों को 60 वर्ष की आयु के बाद ₹3,000 मासिक पेंशन प्रदान करती है।", 
        en: "This scheme provides ₹3,000 monthly pension to small and marginal farmers after 60 years of age." 
      },
      benefits: [
        { hi: "₹3,000 मासिक पेंशन", en: "₹3,000 monthly pension" },
        { hi: "सरकार समान योगदान देती है", en: "Government provides matching contribution" },
        { hi: "पति/पत्नी को पारिवारिक पेंशन", en: "Family pension to spouse" },
        { hi: "स्वैच्छिक और अंशदायी योजना", en: "Voluntary and contributory scheme" },
      ],
      eligibility: [
        { hi: "18-40 वर्ष आयु के किसान", en: "Farmers aged 18-40 years" },
        { hi: "2 हेक्टेयर तक कृषि भूमि", en: "Up to 2 hectares of cultivable land" },
        { hi: "PM-KISAN लाभार्थी पात्र", en: "PM-KISAN beneficiaries eligible" },
      ],
      documents: [
        { hi: "आधार कार्ड", en: "Aadhaar Card" },
        { hi: "बचत खाता/जनधन खाता", en: "Savings/Jan Dhan account" },
        { hi: "भूमि रिकॉर्ड", en: "Land records" },
        { hi: "आयु प्रमाण", en: "Age proof" },
      ],
      website: "https://maandhan.in",
      helpline: "1800-267-6888"
    },
    {
      id: "pkvy",
      icon: CheckCircle,
      title: { hi: "परम्परागत कृषि विकास योजना", en: "Paramparagat Krishi Vikas Yojana (PKVY)" },
      description: { 
        hi: "जैविक खेती को बढ़ावा देने के लिए किसानों को 3 वर्षों में ₹50,000 प्रति हेक्टेयर की सहायता।", 
        en: "Support of ₹50,000 per hectare over 3 years to promote organic farming." 
      },
      benefits: [
        { hi: "₹50,000/हेक्टेयर (3 वर्षों में)", en: "₹50,000/hectare (over 3 years)" },
        { hi: "जैविक प्रमाणन सहायता", en: "Organic certification support" },
        { hi: "जैविक मेलों में भागीदारी", en: "Participation in organic fairs" },
        { hi: "बाजार संपर्क सहायता", en: "Market linkage support" },
      ],
      eligibility: [
        { hi: "50 या अधिक किसानों का समूह", en: "Group of 50 or more farmers" },
        { hi: "न्यूनतम 50 एकड़ क्षेत्र", en: "Minimum 50 acres area" },
        { hi: "3 वर्ष जैविक खेती की प्रतिबद्धता", en: "Commitment for 3 years organic farming" },
      ],
      documents: [
        { hi: "समूह पंजीकरण", en: "Group registration" },
        { hi: "भूमि विवरण", en: "Land details" },
        { hi: "किसानों की सहमति", en: "Farmers' consent" },
        { hi: "बैंक खाता विवरण", en: "Bank account details" },
      ],
      website: "https://pgsindia-ncof.gov.in",
      helpline: "1800-180-1551"
    }
  ];

  const translations = {
    title: { hi: "सभी सरकारी योजनाएं", en: "All Government Schemes" },
    benefits: { hi: "लाभ", en: "Benefits" },
    eligibility: { hi: "पात्रता", en: "Eligibility" },
    documents: { hi: "आवश्यक दस्तावेज", en: "Required Documents" },
    applyOnline: { hi: "ऑनलाइन आवेदन करें", en: "Apply Online" },
    helpline: { hi: "हेल्पलाइन", en: "Helpline" },
    website: { hi: "वेबसाइट", en: "Website" },
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <FileText className="h-6 w-6 text-primary" />
            {translations.title[language]}
          </DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="h-[70vh] pr-4">
          <Tabs defaultValue="pmkisan" className="w-full">
            <TabsList className="flex flex-wrap h-auto gap-2 mb-6 bg-transparent">
              {schemes.map((scheme) => (
                <TabsTrigger 
                  key={scheme.id} 
                  value={scheme.id}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-3 py-2 text-xs sm:text-sm"
                >
                  {scheme.title[language].split(' ')[0]}
                </TabsTrigger>
              ))}
            </TabsList>

            {schemes.map((scheme) => (
              <TabsContent key={scheme.id} value={scheme.id}>
                <Card>
                  <CardHeader className="pb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0">
                        <scheme.icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-xl mb-2">{scheme.title[language]}</CardTitle>
                        <p className="text-muted-foreground">{scheme.description[language]}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Benefits */}
                    <div>
                      <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        {translations.benefits[language]}
                      </h4>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {scheme.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                            {benefit[language]}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Eligibility */}
                    <div>
                      <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        {translations.eligibility[language]}
                      </h4>
                      <ul className="space-y-2">
                        {scheme.eligibility.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                            {item[language]}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Documents */}
                    <div>
                      <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                        <FileText className="h-5 w-5 text-primary" />
                        {translations.documents[language]}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {scheme.documents.map((doc, i) => (
                          <span key={i} className="px-3 py-1 bg-muted rounded-full text-sm">
                            {doc[language]}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-4 pt-4 border-t">
                      <Button asChild>
                        <a href={scheme.website} target="_blank" rel="noopener noreferrer">
                          <Globe className="h-4 w-4 mr-2" />
                          {translations.applyOnline[language]}
                          <ExternalLink className="h-3 w-3 ml-1" />
                        </a>
                      </Button>
                      <Button variant="outline">
                        <Phone className="h-4 w-4 mr-2" />
                        {translations.helpline[language]}: {scheme.helpline}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default SchemesDetailDialog;
