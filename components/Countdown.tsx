'use client';

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { CLOSING_SOON_DAYS } from '@/lib/contentStatus';
import { daysUntil } from '@/lib/utils';
import { useLang } from '@/components/i18n/LanguageProvider';

export function Countdown({ lastDate, plain = false }: { lastDate: string; plain?: boolean }) {
  const { t } = useLang();
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    setDays(daysUntil(lastDate));
  }, [lastDate]);

  if (days === null) return null;

  if (plain) {
    if (days < 0) return <span className="text-muted">{t('Closed', 'बंद')}</span>;
    if (days <= CLOSING_SOON_DAYS) {
      return (
        <span className="font-extrabold text-danger-600 dark:text-danger-300">
          {days === 0 ? t('Today', 'आज') : t(`${days} Days`, `${days} दिन`)}
        </span>
      );
    }
    return <>{t(`${days} Days`, `${days} दिन`)}</>;
  }

  if (days < 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-pill bg-surface-2 px-2 py-0.5 text-[0.7rem] font-semibold text-muted">
        <Clock className="h-3 w-3" /> {t('Closed', 'बंद')}
      </span>
    );
  }

  const tone =
    days <= CLOSING_SOON_DAYS
      ? 'bg-danger-100 text-danger-700 dark:bg-danger-500/15 dark:text-danger-300'
      : days <= 10
        ? 'bg-warning-100 text-warning-700 dark:bg-warning-500/15 dark:text-warning-300'
        : 'bg-success-100 text-success-700 dark:bg-success-500/15 dark:text-success-300';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-pill px-2 py-0.5 text-[0.7rem] font-semibold ${tone}`}
    >
      <Clock className="h-3 w-3" />
      {days === 0 ? t('Last day', 'आज अंतिम दिन') : t(`${days}d left`, `${days} दिन बाकी`)}
    </span>
  );
}
