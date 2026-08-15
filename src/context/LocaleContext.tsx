'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Locale, translations, t } from '@/data/translations';

interface LocaleContextType {
  locale: Locale;
  toggleLocale: () => void;
  t: (key: Record<Locale, string>) => string;
}

const LocaleContext = createContext<LocaleContextType>({
  locale: 'id',
  toggleLocale: () => {},
  t: (key) => key['id'],
});

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('id');

  useEffect(() => {
    const saved = localStorage.getItem('locale') as Locale | null;
    if (saved && (saved === 'id' || saved === 'en')) {
      setLocale(saved);
    }
  }, []);

  const toggleLocale = () => {
    const next = locale === 'id' ? 'en' : 'id';
    setLocale(next);
    localStorage.setItem('locale', next);
  };

  const translate = (key: Record<Locale, string>) => t(key, locale);

  return (
    <LocaleContext.Provider value={{ locale, toggleLocale, t: translate }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}

// Re-export translations for convenience
export { translations };
