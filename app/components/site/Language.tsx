import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';

export type Language = 'en' | 'hi';

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
} | null>(null);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [language, setLanguage] = useState<Language>('en');
  const [languageReady, setLanguageReady] = useState(false);

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem('alaro-language');
      if (savedLanguage === 'en' || savedLanguage === 'hi') setLanguage(savedLanguage);
    } catch (error) {
      console.error('Could not read the saved language preference.', error);
    } finally {
      setLanguageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!languageReady) return;
    try {
      window.localStorage.setItem('alaro-language', language);
    } catch (error) {
      console.error('Could not save the language preference.', error);
    }
  }, [language, languageReady]);

  return <LanguageContext.Provider value={{language, setLanguage}}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider.');
  return context;
}
