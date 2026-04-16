import { createContext, useContext, useState, useCallback } from 'react';
import translations, { languageNames } from './translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('explore-china-lang');
    return saved && translations[saved] ? saved : 'zh';
  });

  const changeLang = useCallback((newLang) => {
    if (translations[newLang]) {
      setLang(newLang);
      localStorage.setItem('explore-china-lang', newLang);
      document.documentElement.lang = newLang;
    }
  }, []);

  const t = translations[lang] || translations.zh;

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t, languageNames }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
