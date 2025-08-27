import { useState } from "react";
import { Language } from "@/components/LanguageSwitcher";
import { X, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import arecaNutsImage from "@/assets/areca-nuts-premium.jpg";
import clovesImage from "@/assets/cloves-spice.jpg";
import cinnamonImage from "@/assets/cinnamon-bark.jpg";
import heroImage from "@/assets/hero-export-port.jpg";

interface GallerySectionProps {
  language: Language;
}

const galleryContent = {
  en: {
    title: "Gallery",
    subtitle: "Showcasing our premium products and export operations"
  },
  id: {
    title: "Galeri",
    subtitle: "Menampilkan produk premium dan operasi ekspor kami"
  }
};

const galleryImages = [
  {
    src: arecaNutsImage,
    alt: "Premium Areca Nuts",
    category: "products"
  },
  {
    src: clovesImage,
    alt: "Indonesian Cloves",
    category: "products"
  },
  {
    src: cinnamonImage,
    alt: "Ceylon Cinnamon Bark",
    category: "products"
  },
  {
    src: heroImage,
    alt: "Export Operations",
    category: "operations"
  },
  {
    src: arecaNutsImage,
    alt: "Warehouse Storage",
    category: "operations"
  },
  {
    src: heroImage,
    alt: "Export Containers",
    category: "operations"
  }
];

export function GallerySection({ language }: GallerySectionProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {galleryContent[language].title}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {galleryContent[language].subtitle}
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div 
                key={index}
                className="relative group cursor-pointer overflow-hidden rounded-xl"
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white">
                    <ZoomIn className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm font-medium">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 text-white hover:bg-white/20"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-6 w-6" />
            </Button>
            <img
              src={selectedImage}
              alt="Gallery Image"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
}