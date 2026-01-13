import { useState, useRef } from "react";
import { Upload, Camera, Loader2, AlertTriangle, CheckCircle2, Leaf, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const DiseaseDetection = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: language === 'hi' ? "फाइल बहुत बड़ी है" : "File too large",
          description: language === 'hi' ? "कृपया 10MB से छोटी फाइल चुनें" : "Please select a file smaller than 10MB",
          variant: "destructive",
        });
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const { data, error } = await supabase.functions.invoke('detect-disease', {
        body: { 
          imageBase64: selectedImage,
          language: language
        }
      });

      if (error) {
        console.error('Edge function error:', error);
        throw new Error(error.message || 'Failed to analyze image');
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      if (data?.analysis) {
        setAnalysisResult(data.analysis);
      } else {
        throw new Error(language === 'hi' ? 'कोई विश्लेषण प्राप्त नहीं हुआ' : 'No analysis received');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      toast({
        title: language === 'hi' ? "विश्लेषण विफल" : "Analysis Failed",
        description: error instanceof Error ? error.message : (language === 'hi' ? "कुछ गलत हो गया" : "Something went wrong"),
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setAnalysisResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatAnalysis = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return (
          <h3 key={index} className="font-bold text-primary mt-4 mb-2 text-lg">
            {line.replace(/\*\*/g, '')}
          </h3>
        );
      }
      if (line.includes('**')) {
        const parts = line.split(/\*\*/);
        return (
          <p key={index} className="mb-1">
            {parts.map((part, i) => 
              i % 2 === 1 ? <strong key={i}>{part}</strong> : part
            )}
          </p>
        );
      }
      if (line.startsWith('- ')) {
        return (
          <li key={index} className="ml-4 mb-1 list-disc">
            {line.substring(2)}
          </li>
        );
      }
      if (line.trim()) {
        return <p key={index} className="mb-2">{line}</p>;
      }
      return null;
    });
  };

  return (
    <section id="disease-detection" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Leaf className="w-4 h-4 mr-2" />
            {t("disease.badge")}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">{t("disease.title1")} </span>
            <span className="text-primary">{t("disease.title2")}</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("disease.subtitle")}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-dashed border-primary/20 bg-card">
            <CardContent className="p-6 md:p-8">
              {!selectedImage ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Camera className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{t("disease.uploadTitle")}</h3>
                  <p className="text-muted-foreground mb-6">{t("disease.uploadDesc")}</p>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                    id="disease-image-input"
                  />
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-primary hover:bg-primary/90"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      {t("disease.selectImage")}
                    </Button>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mt-4">
                    {t("disease.formats")}
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="relative">
                    <img
                      src={selectedImage}
                      alt="Selected plant"
                      className="w-full max-h-96 object-contain rounded-lg border"
                    />
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={handleClear}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>

                  {!analysisResult && (
                    <div className="flex justify-center">
                      <Button
                        onClick={handleAnalyze}
                        disabled={isAnalyzing}
                        className="bg-primary hover:bg-primary/90"
                        size="lg"
                      >
                        {isAnalyzing ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            {t("disease.analyzing")}
                          </>
                        ) : (
                          <>
                            <Leaf className="w-4 h-4 mr-2" />
                            {t("disease.analyzeButton")}
                          </>
                        )}
                      </Button>
                    </div>
                  )}

                  {analysisResult && (
                    <Card className="bg-muted/50 border-primary/20">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-4">
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                          <h3 className="text-lg font-semibold">{t("disease.resultTitle")}</h3>
                        </div>
                        <div className="prose prose-sm dark:prose-invert max-w-none">
                          {formatAnalysis(analysisResult)}
                        </div>
                        
                        <div className="mt-6 pt-4 border-t border-primary/20">
                          <div className="flex items-start gap-2 text-sm text-muted-foreground">
                            <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <p>{t("disease.disclaimer")}</p>
                          </div>
                        </div>

                        <div className="mt-4 flex justify-center">
                          <Button variant="outline" onClick={handleClear}>
                            {t("disease.analyzeAnother")}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DiseaseDetection;
