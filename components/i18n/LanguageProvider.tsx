'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type Lang = 'hi' | 'en';

interface LangContextValue {
  lang: Lang;
  toggle: () => void;
  setLang: (l: Lang) => void;
  /** pick localized string: t(english, hindi) */
  t: (en: string, hi: string) => string;
}

const LangContext = createContext<LangContextValue | undefined>(undefined);

function applyDocumentLang(lang: Lang) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    document.documentElement.dir = 'ltr';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    const stored = localStorage.getItem('rt-lang') as Lang | null;
    const initial: Lang = stored === 'en' || stored === 'hi' ? stored : 'en';
    setLangState(initial);
    applyDocumentLang(initial);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('rt-lang', l);
    applyDocumentLang(l);
  };

  const toggle = () => setLang(lang === 'hi' ? 'en' : 'hi');
  const t = (en: string, hi: string) => (lang === 'hi' ? hi : en);

  return (
    <LangContext.Provider value={{ lang, toggle, setLang, t }}>{children}</LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
