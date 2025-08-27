import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export type Language = 'en' | 'id';

interface LanguageSwitcherProps {
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

export function LanguageSwitcher({ currentLanguage, onLanguageChange }: LanguageSwitcherProps) {
  return (
    <div className="flex items-center gap-1 bg-card/50 backdrop-blur-sm rounded-lg p-1 border border-border/30">
      <Globe className="h-4 w-4 text-muted-foreground mx-2" />
      <Button
        variant={currentLanguage === 'en' ? 'cta' : 'ghost'}
        size="sm"
        onClick={() => onLanguageChange('en')}
        className="text-xs font-medium px-3 py-1.5 h-8"
      >
        EN
      </Button>
      <Button
        variant={currentLanguage === 'id' ? 'cta' : 'ghost'}
        size="sm"
        onClick={() => onLanguageChange('id')}
        className="text-xs font-medium px-3 py-1.5 h-8"
      >
        ID
      </Button>
    </div>
  );
}