'use client';

import { useLang } from '@/components/i18n/LanguageProvider';

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, toggle } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={lang === 'hi' ? 'भाषा बदलें (अंग्रेज़ी में देखें)' : 'Change language (view in Hindi)'}
      className={`inline-flex h-11 items-center rounded-btn border border-border bg-surface px-3 text-xs font-semibold text-text-soft transition-colors hover:bg-surface-2 hover:text-text sm:text-sm ${className}`}
    >
      {lang === 'hi' ? 'हिंदी' : 'English'}
    </button>
  );
}
