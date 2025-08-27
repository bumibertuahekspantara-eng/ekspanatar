import { Language } from "@/components/LanguageSwitcher";
import { ArrowRight, Leaf, Package, Truck, CheckCircle } from "lucide-react";

interface QualitySectionProps {
  language: Language;
}

const qualityContent = {
  en: {
    title: "Our Commitment to Quality",
    subtitle: "From harvest to export, we maintain the highest standards",
    processTitle: "Quality Process"
  },
  id: {
    title: "Komitmen Kami terhadap Kualitas",
    subtitle: "Dari panen hingga ekspor, kami menjaga standar tertinggi",
    processTitle: "Proses Kualitas"
  }
};

const processSteps = {
  en: [
    { icon: Leaf, title: "Harvest", description: "Selective harvesting at optimal maturity" },
    { icon: CheckCircle, title: "Drying", description: "Controlled drying process for perfect moisture" },
    { icon: Package, title: "Sorting", description: "Rigorous quality sorting and grading" },
    { icon: Package, title: "Packing", description: "Hygienic packaging with quality seals" },
    { icon: Truck, title: "Export", description: "Secure shipping to global destinations" }
  ],
  id: [
    { icon: Leaf, title: "Panen", description: "Panen selektif pada kematangan optimal" },
    { icon: CheckCircle, title: "Pengeringan", description: "Proses pengeringan terkontrol untuk kelembaban sempurna" },
    { icon: Package, title: "Penyortiran", description: "Penyortiran dan penilaian kualitas yang ketat" },
    { icon: Package, title: "Pengemasan", description: "Pengemasan higienis dengan segel kualitas" },
    { icon: Truck, title: "Ekspor", description: "Pengiriman aman ke destinasi global" }
  ]
};

// Mock certification logos - replace with actual certification images
const certifications = [
  { name: "OSS", description: "Online Single Submission" },
  { name: "Kemenkumham", description: "Ministry of Law & Human Rights" },
  { name: "DJP", description: "Directorate General of Taxes" },
  { name: "Bea Cukai", description: "Directorate General of Customs" },
  { name: "Go4WorldBusiness", description: "Global Trade Platform" },
  { name: "InaExport", description: "Indonesia Export Directory" },
];

export function QualitySection({ language }: QualitySectionProps) {
  return (
    <section id="quality" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {qualityContent[language].title}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {qualityContent[language].subtitle}
            </p>
          </div>

          {/* Process Flow */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-center text-foreground mb-12">
              {qualityContent[language].processTitle}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
              {processSteps[language].map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative">
                    {/* Process Card */}
                    <div className="card-elevated p-6 text-center group hover:shadow-medium transition-all duration-300">
                      <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-primary group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {step.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {step.description}
                      </p>
                    </div>

                    {/* Arrow (hidden on last item) */}
                    {index < processSteps[language].length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                          <ArrowRight className="h-4 w-4 text-foreground" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Certifications */}
          <div className="card-floating p-8">
            <h3 className="text-2xl font-semibold text-center text-foreground mb-8">
              {language === 'en' ? 'Certifications & Compliance' : 'Sertifikasi & Kepatuhan'}
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="p-4 border border-border/50 rounded-lg hover:shadow-soft transition-all duration-300 text-center group"
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-bold text-xs">
                      {cert.name.substring(0, 3)}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">
                    {cert.name}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-tight">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}