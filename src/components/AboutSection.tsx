import { motion } from "framer-motion";
import { Language } from "@/components/LanguageSwitcher";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Target, Eye, Award, Globe } from "lucide-react";

interface AboutSectionProps {
  language: Language;
}

const aboutContent = {
  en: {
    title: "Who We Are",
    content: "PT Bumi Bertuah Ekspantara is a leading Indonesian company specializing in the export of premium areca nuts and exotic spices. With strong commitment to quality, sustainability, and customer satisfaction, we have built a trusted reputation in the global market.",
    visionTitle: "Vision",
    vision: "To be a global leader in the export of Indonesian betel nuts and spices, enriching lives through authentic flavors while promoting sustainable agriculture and local economic growth.",
    missionTitle: "Mission", 
    mission: "To bring the diverse flavors of Indonesia to the world, sourcing the finest betel nuts and spices from across the archipelago with strict quality control.",
    valuesTitle: "Our Values"
  },
  id: {
    title: "Siapa Kami",
    content: "PT Bumi Bertuah Ekspantara adalah perusahaan terkemuka di Indonesia yang berspesialisasi dalam ekspor pinang dan rempah premium. Dengan komitmen pada kualitas, keberlanjutan, dan kepuasan pelanggan, kami dipercaya di pasar global.",
    visionTitle: "Visi",
    vision: "Menjadi pemimpin global dalam ekspor pinang dan rempah Indonesia, memperkaya kehidupan melalui cita rasa autentik sekaligus mendukung pertanian berkelanjutan & pertumbuhan ekonomi lokal.",
    missionTitle: "Misi",
    mission: "Menghadirkan cita rasa Indonesia ke seluruh dunia dengan kualitas terbaik dari nusantara, didukung kontrol kualitas ketat.",
    valuesTitle: "Nilai-Nilai Kami"
  }
};

const values = {
  en: [
    { icon: Award, title: "Quality Excellence", description: "Unwavering commitment to premium standards" },
    { icon: Globe, title: "Global Reach", description: "Serving markets worldwide with reliability" },
    { icon: Target, title: "Sustainability", description: "Supporting local farmers and eco-friendly practices" }
  ],
  id: [
    { icon: Award, title: "Keunggulan Kualitas", description: "Komitmen tak tergoyahkan pada standar premium" },
    { icon: Globe, title: "Jangkauan Global", description: "Melayani pasar dunia dengan keandalan" },
    { icon: Target, title: "Keberlanjutan", description: "Mendukung petani lokal dan praktik ramah lingkungan" }
  ]
};

export function AboutSection({ language }: AboutSectionProps) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <section id="about" className="py-16 lg:py-24 relative" ref={ref}>
      {/* Background Layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 to-neutral-100"></div>
      
      {/* Content Layer */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Main About Card */}
          <motion.div 
            className="card-floating p-8 lg:p-12 mb-12"
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  {aboutContent[language].title}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {aboutContent[language].content}
                </p>
                
                {/* Vision */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Eye className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold text-foreground">
                      {aboutContent[language].visionTitle}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed pl-9">
                    {aboutContent[language].vision}
                  </p>
                </div>

                {/* Mission */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Target className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold text-foreground">
                      {aboutContent[language].missionTitle}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed pl-9">
                    {aboutContent[language].mission}
                  </p>
                </div>
              </motion.div>

              {/* Values Cards */}
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0, x: 50 }}
                animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              >
                <h3 className="text-2xl font-semibold text-foreground mb-6">
                  {aboutContent[language].valuesTitle}
                </h3>
                {values[language].map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <motion.div 
                      key={index} 
                      className="card-elevated p-6 hover:shadow-medium transition-all duration-300"
                      initial={{ opacity: 0, y: 30 }}
                      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                      transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-primary">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-foreground mb-2">
                            {value.title}
                          </h4>
                          <p className="text-muted-foreground">
                            {value.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}