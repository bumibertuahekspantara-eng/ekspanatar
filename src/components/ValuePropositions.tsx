import { motion } from "framer-motion";
import { Language } from "@/components/LanguageSwitcher";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { MapPin, Shield, Clock, Award } from "lucide-react";

interface ValuePropositionsProps {
  language: Language;
}

const valueContent = {
  en: {
    title: "Why Choose Us",
    subtitle: "Delivering excellence in every aspect of our business"
  },
  id: {
    title: "Mengapa Memilih Kami",
    subtitle: "Menghadirkan keunggulan dalam setiap aspek bisnis kami"
  }
};

const values = {
  en: [
    {
      icon: MapPin,
      title: "Premium Indonesian Origin",
      description: "Sourced directly from the finest plantations across Indonesia's most fertile regions."
    },
    {
      icon: Shield,
      title: "Hygienic Processing & Export Standards",
      description: "State-of-the-art facilities ensuring the highest quality and safety standards."
    },
    {
      icon: Clock,
      title: "Reliable Supply & On-Time Delivery", 
      description: "Consistent availability and punctual delivery to meet your business needs."
    },
    {
      icon: Award,
      title: "Certified Quality & Industry Trust",
      description: "Internationally certified with proven track record of customer satisfaction."
    }
  ],
  id: [
    {
      icon: MapPin,
      title: "Asal Indonesia Premium",
      description: "Bersumber langsung dari perkebunan terbaik di wilayah paling subur Indonesia."
    },
    {
      icon: Shield,
      title: "Proses Higienis & Standar Ekspor",
      description: "Fasilitas canggih memastikan standar kualitas dan keamanan tertinggi."
    },
    {
      icon: Clock,
      title: "Pasokan Andal & Pengiriman Tepat Waktu",
      description: "Ketersediaan konsisten dan pengiriman tepat waktu untuk kebutuhan bisnis Anda."
    },
    {
      icon: Award,
      title: "Kualitas Bersertifikat & Kepercayaan Industri",
      description: "Bersertifikat internasional dengan rekam jejak kepuasan pelanggan yang terbukti."
    }
  ]
};

export function ValuePropositions({ language }: ValuePropositionsProps) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-emerald-accent/5" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {valueContent[language].title}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {valueContent[language].subtitle}
            </p>
          </motion.div>

          {/* Values Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values[language].map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div 
                  key={index} 
                  className="card-floating text-center p-8 group hover:scale-105 transition-all duration-300"
                  initial={{ opacity: 0, y: 50 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                  whileHover={{ y: -10 }}
                >
                  <motion.div 
                    className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-primary group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}