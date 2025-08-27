import { useState } from "react";
import { Language } from "@/components/LanguageSwitcher";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProductsSection } from "@/components/ProductsSection";
import { ValuePropositions } from "@/components/ValuePropositions";
import { QualitySection } from "@/components/QualitySection";
import { GallerySection } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const Index = () => {
  const [language, setLanguage] = useState<Language>('en');

  return (
    <div className="min-h-screen bg-background">
      <Header language={language} onLanguageChange={setLanguage} />
      <HeroSection language={language} />
      <AboutSection language={language} />
      <ProductsSection language={language} />
      <ValuePropositions language={language} />
      <QualitySection language={language} />
      <GallerySection language={language} />
      <ContactSection language={language} />
      <Footer language={language} />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
