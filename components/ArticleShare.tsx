'use client';

import { useState } from 'react';
import { MessageCircle, Send, Link2, Check } from 'lucide-react';
import { useContent } from '@/components/ContentProvider';
import { useLang } from '@/components/i18n/LanguageProvider';

export function ArticleShare({ path, title }: { path: string; title: string }) {
  const { t } = useLang();
  const { site } = useContent();
  const [copied, setCopied] = useState(false);
  const url = `${site.url}${path}`;
  const text = `${title} — ${site.name}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt(t('Copy this link:', 'यह लिंक कॉपी करें:'), url);
    }
  }

  const base =
    'inline-flex h-9 items-center gap-1.5 rounded-btn border border-border bg-surface px-3 text-xs font-semibold text-text-soft transition-colors hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700 dark:hover:bg-primary-500/10 dark:hover:text-primary-200';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-semibold text-muted">{t('Share:', 'शेयर करें:')}</span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={base}
        aria-label={t('Share on WhatsApp', 'WhatsApp पर शेयर करें')}
      >
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        WhatsApp
      </a>
      <a
        href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={base}
        aria-label={t('Share on Telegram', 'Telegram पर शेयर करें')}
      >
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
        Telegram
      </a>
      <button type="button" onClick={copy} className={base} aria-label={t('Copy link', 'लिंक कॉपी करें')}>
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-success-600 dark:text-success-400" aria-hidden="true" />
            {t('Copied', 'कॉपी हो गया')}
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            {t('Copy link', 'लिंक कॉपी')}
          </>
        )}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? t('Link copied to clipboard', 'लिंक क्लिपबोर्ड पर कॉपी हो गया') : ''}
      </span>
    </div>
  );
}
