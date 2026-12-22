import { Sparkles } from 'lucide-react';
import { T } from '@/components/i18n/T';
import type { PostBadge } from '@/lib/types';

const classes: Record<PostBadge, string> = {
  new: 'bg-[#c80000] text-white new-blink',
  out: 'bg-success-600 text-white',
  'last-date': 'bg-danger-500 text-white',
  extended: 'bg-warning-500 text-white',
  'result-out': 'bg-success-600 text-white',
};

const labels: Record<PostBadge, { en: string; hi: string }> = {
  new: { en: 'New', hi: 'नया' },
  out: { en: 'Out', hi: 'आउट' },
  'last-date': { en: 'Closing Soon', hi: 'जल्द बंद' },
  extended: { en: 'Extended', hi: 'बढ़ाया' },
  'result-out': { en: 'Result Out', hi: 'रिजल्ट आउट' },
};

export function StatusBadge({ badge }: { badge?: PostBadge }) {
  if (!badge) return null;
  return (
    <span
      className={`inline-flex items-center rounded-pill px-2.5 py-0.5 text-[0.65rem] font-extrabold uppercase leading-5 tracking-wide shadow-sm ${classes[badge]}`}
    >
      <T en={labels[badge].en} hi={labels[badge].hi} />
    </span>
  );
}

export function FreshBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`new-blink inline-flex items-center gap-1 rounded-full bg-[#c80000] px-2.5 py-0.5 text-[0.65rem] font-extrabold uppercase leading-5 tracking-wide text-white shadow-sm ${className}`}
    >
      <Sparkles className="h-3 w-3" aria-hidden="true" />
      <T en="New" hi="नया" />
    </span>
  );
}
