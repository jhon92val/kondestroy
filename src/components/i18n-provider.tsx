"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import en from '@/data/en.json';
import es from '@/data/es.json';

const translations: any = { en, es };

type Locale = 'en' | 'es';

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, replacements?: { [key: string]: string | number }) => any;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider = ({ children }: { children: React.ReactNode }) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [locale, setLocaleState] = useState<Locale>('es');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const langFromUrl = searchParams.get('lang') as Locale;
    if (langFromUrl && ['en', 'es'].includes(langFromUrl)) {
      if (locale !== langFromUrl) setLocaleState(langFromUrl);
      localStorage.setItem('locale', langFromUrl);
    } else {
      const storedLocale = localStorage.getItem('locale') as Locale;
      if (storedLocale && ['en', 'es'].includes(storedLocale)) {
        if (locale !== storedLocale) setLocaleState(storedLocale);
      }
    }
  }, [searchParams, locale]);

  const setLocale = (newLocale: Locale) => {
    localStorage.setItem('locale', newLocale);
    const currentParams = new URLSearchParams(searchParams.toString());
    currentParams.set('lang', newLocale);
    router.replace(`${pathname}?${currentParams.toString()}`);
    setLocaleState(newLocale);
  };

  const t = (key: string, replacements?: { [key: string]: string | number }): any => {
    const keys = key.split('.');
    let result = translations[locale];
    let fallbackResult = translations['en'];

    for (const k of keys) {
      if (result) {
        result = result[k];
      }
      if (fallbackResult) {
        fallbackResult = fallbackResult[k];
      }
    }

    if (result === undefined) {
      result = fallbackResult;
    }

    if (result === undefined) {
      return key;
    }

    if (typeof result !== 'string') {
      return result;
    }

    let text = result;

    if (replacements) {
      Object.keys(replacements).forEach(rKey => {
        text = text.replace(`{${rKey}}`, String(replacements[rKey]));
      });
    }

    return text;
  };

  if (!isMounted) {
    return null;
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};
