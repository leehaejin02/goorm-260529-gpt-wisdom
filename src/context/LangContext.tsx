import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Lang } from '../types/quote';

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  cycleLang: () => void;
}

const LangContext = createContext<LangContextValue | null>(null);

const LANG_ORDER: Lang[] = ['ko', 'en', 'ja'];

function getInitialLang(): Lang {
  const saved = localStorage.getItem('pocketwisdom-lang');
  if (saved === 'ko' || saved === 'en' || saved === 'ja') return saved;
  const browser = navigator.language.slice(0, 2);
  if (browser === 'ko' || browser === 'ja') return browser;
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    localStorage.setItem('pocketwisdom-lang', next);
  }, []);

  const cycleLang = useCallback(() => {
    setLangState((prev) => {
      const idx = LANG_ORDER.indexOf(prev);
      const next = LANG_ORDER[(idx + 1) % LANG_ORDER.length];
      localStorage.setItem('pocketwisdom-lang', next);
      return next;
    });
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang, cycleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
}

export const LANG_LABELS: Record<Lang, string> = {
  ko: 'KO',
  en: 'EN',
  ja: 'JA',
};
