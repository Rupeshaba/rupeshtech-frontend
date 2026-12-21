'use client';

import { useState } from 'react';
import { Bell, X } from 'lucide-react';
import { useContent } from '@/components/ContentProvider';
import { primaryChannel } from '@/lib/siteSocials';
import { useLang } from '@/components/i18n/LanguageProvider';

/**
 * Mobile bottom bar. Renders only when a real verified channel URL is configured;
 * never falls back to placeholder social URLs.
 */
export function StayUpdatedBar() {
  const { t } = useLang();
  const { site } = useContent();
  const [hidden, setHidden] = useState(false);
  const channel = primaryChannel(site);
  if (hidden || !channel) return null;

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
        <div className="mx-auto flex max-w-lg items-center gap-2.5 rounded-card-lg bg-navy px-3 py-2.5 text-white shadow-card-strong ring-1 ring-white/15">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-btn bg-white/10">
            <Bell className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-extrabold leading-tight">
              {t('Stay Updated', 'अपडेट रहें')}
            </p>
            <p className="mt-0.5 truncate text-[11px] leading-tight text-white/70">
              {t('New jobs & results on our channel', 'नई नौकरी व रिजल्ट हमारे चैनल पर')}
            </p>
          </div>
          <a
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 rounded-btn bg-white px-3 py-2 text-[11px] font-bold text-primary-700 shadow-sm transition-colors hover:bg-primary-50"
          >
            {channel.label}
          </a>
          <button
            type="button"
            onClick={() => setHidden(true)}
            aria-label={t('Dismiss', 'बंद करें')}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-btn text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="h-20 lg:hidden" aria-hidden="true" />
    </>
  );
}
