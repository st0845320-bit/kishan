import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import MSPSection from "@/components/MSPSection";
import SchemesSection from "@/components/SchemesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Services />
      <MSPSection />
      <SchemesSection />
      <Footer />
    </div>
  );
};

export default Index;
