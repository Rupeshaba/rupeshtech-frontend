import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { T } from '@/components/i18n/T';
import { cn } from '@/lib/utils';

export function HomeSectionHeading({
  id,
  icon,
  titleEn,
  titleHi,
  href,
  linkEn = 'View all',
  linkHi = 'सभी देखें',
  className,
}: {
  id?: string;
  icon?: ReactNode;
  titleEn: string;
  titleHi: string;
  href?: string;
  linkEn?: string;
  linkHi?: string;
  className?: string;
}) {
  return (
    <div className={cn('mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2', className)}>
      <div className="flex min-w-0 items-center gap-2.5">
        {icon ? (
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200">
            {icon}
          </span>
        ) : null}
        <h2 id={id} className="min-w-0 text-balance font-display text-xl font-bold tracking-tight text-navy dark:text-text sm:text-[1.35rem]">
          <T en={titleEn} hi={titleHi} />
        </h2>
      </div>
      {href ? (
        <Link
          href={href}
          className="group inline-flex min-h-10 shrink-0 items-center gap-1 text-sm font-semibold text-primary-700 transition-colors hover:text-primary-800 dark:text-primary-300"
        >
          <T en={linkEn} hi={linkHi} />
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
