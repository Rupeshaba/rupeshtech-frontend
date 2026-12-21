'use client';

import { useLang } from '@/components/i18n/LanguageProvider';

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, toggle } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={lang === 'hi' ? 'भाषा बदलें (अंग्रेज़ी में देखें)' : 'Change language (view in Hindi)'}
      className={`inline-flex h-9 items-center rounded-md border border-border bg-surface px-2.5 text-[11px] font-semibold text-text-soft transition-colors hover:bg-surface-2 hover:text-text sm:px-3 sm:text-xs ${className}`}
    >
      {lang === 'hi' ? 'हिंदी' : 'English'}
    </button>
  );
}
