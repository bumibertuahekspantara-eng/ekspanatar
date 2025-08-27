import { Language } from "@/components/LanguageSwitcher";
import { Leaf, Instagram, Linkedin, MessageCircle } from "lucide-react";

interface FooterProps {
  language: Language;
}

const footerContent = {
  en: {
    company: "PT Bumi Bertuah Ekspantara",
    description: "Leading Indonesian exporter of premium areca nuts and exotic spices to global markets.",
    quickLinks: "Quick Links",
    links: [
      { name: "Home", href: "#home" },
      { name: "Products", href: "#products" },
      { name: "Quality", href: "#quality" },
      { name: "Contact", href: "#contact" }
    ],
    social: "Follow Us",
    copyright: "All Rights Reserved."
  },
  id: {
    company: "PT Bumi Bertuah Ekspantara",
    description: "Eksportir terkemuka Indonesia untuk pinang dan rempah-rempah eksotis premium ke pasar global.",
    quickLinks: "Tautan Cepat",
    links: [
      { name: "Beranda", href: "#home" },
      { name: "Produk", href: "#products" },
      { name: "Kualitas", href: "#quality" },
      { name: "Kontak", href: "#contact" }
    ],
    social: "Ikuti Kami",
    copyright: "Hak Cipta Dilindungi."
  }
};

const socialLinks = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com/company/bumibertuah",
    color: "hover:text-blue-600"
  },
  {
    name: "Instagram", 
    icon: Instagram,
    href: "https://instagram.com/bumibertuah.id",
    color: "hover:text-pink-600"
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    href: "https://wa.me/6281234567890",
    color: "hover:text-green-600"
  }
];

export function Footer({ language }: FooterProps) {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/20">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">PT Bumi Bertuah</h2>
                <p className="text-sm text-white/80 -mt-1">Ekspantara</p>
              </div>
            </div>
            <p className="text-white/90 leading-relaxed mb-6">
              {footerContent[language].description}
            </p>
            
            {/* Social Media */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">
                {footerContent[language].social}
              </h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center w-10 h-10 rounded-lg bg-white/20 text-white transition-all duration-300 hover:bg-white/30 hover:scale-110 ${social.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">
              {footerContent[language].quickLinks}
            </h3>
            <ul className="space-y-3">
              {footerContent[language].links.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/90 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">
              {language === 'en' ? 'Contact Info' : 'Info Kontak'}
            </h3>
            <div className="space-y-3 text-white/90">
              <p className="text-sm">
                Jl. Perdagangan No. 123<br />
                Jakarta Pusat, Indonesia 10110
              </p>
              <p className="text-sm">
                <a 
                  href="mailto:export@bumibertuah.com"
                  className="hover:text-white transition-colors"
                >
                  export@bumibertuah.com
                </a>
              </p>
              <p className="text-sm">
                <a 
                  href="tel:+622112345678"
                  className="hover:text-white transition-colors"
                >
                  +62 21 1234 5678
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-white/80 text-sm">
            © 2025 {footerContent[language].company} – {footerContent[language].copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}