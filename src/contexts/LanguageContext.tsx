import { createContext, useContext, useState, useEffect, ReactNode, useLayoutEffect } from 'react';
import { Language } from '@/lib/i18n';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('pl');

  useLayoutEffect(() => {
    const stored = window.localStorage.getItem('mjm_lang');
    setLanguageState((stored === 'en' || stored === 'pl') ? stored : 'pl');
  })

  useEffect(() => {
    window.localStorage.setItem('mjm_lang', language);
  }, [language])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    window.localStorage.setItem('mjm_lang', lang);
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
