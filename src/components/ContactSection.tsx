import { useState } from "react";
import { motion } from "framer-motion";
import { Language } from "@/components/LanguageSwitcher";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Mail, Phone, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ContactSectionProps {
  language: Language;
}

const contactContent = {
  en: {
    title: "Get in Touch",
    subtitle: "Ready to discuss your spice and areca nut requirements?",
    form: {
      name: "Name",
      company: "Company",
      email: "Email",
      message: "Message",
      submit: "Send Message"
    },
    info: {
      address: "Address",
      email: "Email",
      phone: "Phone",
      whatsapp: "WhatsApp Business"
    },
    success: "Message sent successfully!",
    error: "Failed to send message. Please try again."
  },
  id: {
    title: "Hubungi Kami",
    subtitle: "Siap untuk mendiskusikan kebutuhan rempah dan pinang Anda?",
    form: {
      name: "Nama",
      company: "Perusahaan", 
      email: "Email",
      message: "Pesan",
      submit: "Kirim Pesan"
    },
    info: {
      address: "Alamat",
      email: "Email",
      phone: "Telepon",
      whatsapp: "WhatsApp Bisnis"
    },
    success: "Pesan berhasil dikirim!",
    error: "Gagal mengirim pesan. Silakan coba lagi."
  }
};

export function ContactSection({ language }: ContactSectionProps) {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: contactContent[language].success,
        description: "We'll get back to you within 24 hours.",
      });
      
      setFormData({ name: '', company: '', email: '', message: '' });
    } catch (error) {
      toast({
        title: contactContent[language].error,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const companyInfo = {
    address: "Jl. Perdagangan No. 123, Jakarta Pusat, Indonesia 10110",
    email: "export@bumibertuah.com",
    phone: "+62 21 1234 5678",
    whatsapp: "+62 812 3456 7890"
  };

  const openWhatsApp = () => {
    const message = language === 'en' 
      ? "Hello! I'm interested in your premium Indonesian spices and areca nuts."
      : "Halo! Saya tertarik dengan rempah-rempah dan pinang premium Indonesia Anda.";
    const url = `https://wa.me/${companyInfo.whatsapp.replace(/\s/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-background" ref={ref}>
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
              {contactContent[language].title}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {contactContent[language].subtitle}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div 
              className="card-elevated p-8"
              initial={{ opacity: 0, x: -50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {contactContent[language].form.name}
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {contactContent[language].form.company}
                    </label>
                    <Input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {contactContent[language].form.email}
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {contactContent[language].form.message}
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full"
                  />
                </div>

                <Button 
                  type="submit" 
                  variant="cta" 
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      {contactContent[language].form.submit}
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              {/* Company Info Card */}
              <div className="card-elevated p-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {contactContent[language].info.address}
                      </h3>
                      <p className="text-muted-foreground">
                        {companyInfo.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {contactContent[language].info.email}
                      </h3>
                      <a 
                        href={`mailto:${companyInfo.email}`}
                        className="text-primary hover:underline"
                      >
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {contactContent[language].info.phone}
                      </h3>
                      <a 
                        href={`tel:${companyInfo.phone}`}
                        className="text-primary hover:underline"
                      >
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MessageCircle className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">
                        {contactContent[language].info.whatsapp}
                      </h3>
                      <button 
                        onClick={openWhatsApp}
                        className="text-primary hover:underline"
                      >
                        {companyInfo.whatsapp}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp Button */}
              <Button 
                onClick={openWhatsApp}
                variant="outline-gold"
                size="lg"
                className="w-full"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                {language === 'en' ? 'Chat on WhatsApp' : 'Chat di WhatsApp'}
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}