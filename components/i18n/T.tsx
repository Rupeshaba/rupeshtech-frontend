'use client';

import { useLang } from './LanguageProvider';

export function T({ en, hi }: { en: string; hi?: string }) {
  const { lang } = useLang();
  return <>{lang === 'hi' && hi ? hi : en}</>;
}
