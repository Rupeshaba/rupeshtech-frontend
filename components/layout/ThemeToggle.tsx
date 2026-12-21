'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeProvider';
import { useLang } from '@/components/i18n/LanguageProvider';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const { t } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? t('Switch to light mode', 'लाइट मोड पर जाएं') : t('Switch to dark mode', 'डार्क मोड पर जाएं')}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-btn border border-border bg-surface text-text-soft transition-colors hover:bg-surface-2 hover:text-text ${className}`}
    >
      {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  );
}
