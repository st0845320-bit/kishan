import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CropRecommendationForm from "@/components/CropRecommendationForm";
import DiseaseDetection from "@/components/DiseaseDetection";
import MSPSection from "@/components/MSPSection";
import SchemesSection from "@/components/SchemesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Services />
      <CropRecommendationForm />
      <DiseaseDetection />
      <MSPSection />
      <SchemesSection />
      <Footer />
    </div>
  );
};

export default Index;
