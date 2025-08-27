import { motion } from "framer-motion";
import { Language } from "@/components/LanguageSwitcher";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { Package, Star, Truck } from "lucide-react";
import arecaNutsImage from "@/assets/areca-nuts-premium.jpg";
import clovesImage from "@/assets/cloves-spice.jpg";
import cinnamonImage from "@/assets/cinnamon-bark.jpg";

interface ProductsSectionProps {
  language: Language;
}

const productsContent = {
  en: {
    title: "Our Products",
    subtitle: "Premium Indonesian spices and areca nuts for global markets",
    cta: "Request Quote"
  },
  id: {
    title: "Produk Kami", 
    subtitle: "Rempah-rempah Indonesia premium dan pinang untuk pasar global",
    cta: "Minta Penawaran"
  }
};

const products = {
  en: [
    {
      name: "Areca Nut (Pinang)",
      description: "Whole & Split varieties, Premium Export Standard. Carefully selected from the finest Indonesian plantations.",
      image: arecaNutsImage,
      specs: ["Moisture: < 14%", "Size: 14-20mm", "Purity: 98%+"],
      packaging: ["50kg Jute Bags", "25kg PP Bags", "Custom Packaging"]
    },
    {
      name: "Cloves (Cengkeh)",
      description: "Strong aromatic Indonesian cloves with exceptional oil content. Premium quality for international markets.",
      image: clovesImage,
      specs: ["Oil Content: 15-20%", "Moisture: < 12%", "Purity: 99%+"],
      packaging: ["25kg Cartons", "50kg Bags", "Bulk Export"]
    },
    {
      name: "Cinnamon (Kayu Manis)",
      description: "Authentic Ceylon-type cinnamon bark with sweet, delicate aroma. Perfect for culinary and pharmaceutical use.",
      image: cinnamonImage,
      specs: ["Bark Thickness: 2-4mm", "Oil Content: 2-4%", "Grade A Quality"],
      packaging: ["20kg Cartons", "10kg Bags", "Custom Cuts"]
    }
  ],
  id: [
    {
      name: "Pinang (Areca Nut)",
      description: "Varietas utuh & belah, Standar Ekspor Premium. Dipilih dengan teliti dari perkebunan terbaik Indonesia.",
      image: arecaNutsImage,
      specs: ["Kelembaban: < 14%", "Ukuran: 14-20mm", "Kemurnian: 98%+"],
      packaging: ["Karung Goni 50kg", "Karung PP 25kg", "Kemasan Khusus"]
    },
    {
      name: "Cengkeh (Cloves)",
      description: "Cengkeh Indonesia beraroma kuat dengan kandungan minyak eksepsional. Kualitas premium untuk pasar internasional.",
      image: clovesImage,
      specs: ["Kandungan Minyak: 15-20%", "Kelembaban: < 12%", "Kemurnian: 99%+"],
      packaging: ["Karton 25kg", "Karung 50kg", "Ekspor Curah"]
    },
    {
      name: "Kayu Manis (Cinnamon)",
      description: "Kulit kayu manis tipe Ceylon asli dengan aroma manis halus. Sempurna untuk kuliner dan farmasi.",
      image: cinnamonImage,
      specs: ["Ketebalan Kulit: 2-4mm", "Kandungan Minyak: 2-4%", "Kualitas Grade A"],
      packaging: ["Karton 20kg", "Karung 10kg", "Potongan Khusus"]
    }
  ]
};

export function ProductsSection({ language }: ProductsSectionProps) {
  const { ref, isVisible } = useScrollAnimation();
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="products" className="py-16 lg:py-24 bg-background" ref={ref}>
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
              {productsContent[language].title}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {productsContent[language].subtitle}
            </p>
          </motion.div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products[language].map((product, index) => (
              <motion.div 
                key={index} 
                className="card-elevated p-0 overflow-hidden group hover:shadow-strong transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                whileHover={{ y: -10 }}
              >
                {/* Product Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-gradient-gold text-foreground px-3 py-1 rounded-full text-sm font-semibold">
                      Premium
                    </div>
                  </div>
                </div>

                {/* Product Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Specifications */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Star className="h-4 w-4 text-accent" />
                      {language === 'en' ? 'Specifications' : 'Spesifikasi'}
                    </h4>
                    <ul className="space-y-1">
                      {product.specs.map((spec, specIndex) => (
                        <li key={specIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Packaging */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Package className="h-4 w-4 text-accent" />
                      {language === 'en' ? 'Packaging' : 'Kemasan'}
                    </h4>
                    <ul className="space-y-1">
                      {product.packaging.map((pkg, pkgIndex) => (
                        <li key={pkgIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                          {pkg}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <Button 
                    variant="outline-gold" 
                    size="sm"
                    className="w-full"
                    onClick={scrollToContact}
                  >
                    <Truck className="mr-2 h-4 w-4" />
                    {productsContent[language].cta}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}