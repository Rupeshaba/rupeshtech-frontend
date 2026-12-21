import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import { T } from '@/components/i18n/T';

export interface Crumb {
  name: string;
  nameHi?: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  tone = 'default',
}: {
  items: Crumb[];
  tone?: 'default' | 'light';
}) {
  const light = tone === 'light';
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        'flex flex-wrap items-center gap-1.5 text-xs',
        light ? 'text-white/70' : 'text-muted',
      )}
    >
      <Link
        href="/"
        className={cn(
          'inline-flex items-center gap-1 transition-colors',
          light ? 'text-white/85 hover:text-white' : 'hover:text-primary-600 dark:hover:text-primary-300',
        )}
      >
        <Home className="h-3.5 w-3.5" /> <T en="Home" hi="होम" />
      </Link>
      {items.map((item, i) => (
        <span key={i} className="inline-flex min-w-0 items-center gap-1.5">
          <ChevronRight className={cn('h-3.5 w-3.5 shrink-0', light && 'text-white/40')} />
          {item.href ? (
            <Link
              href={item.href}
              className={cn(
                'transition-colors',
                light ? 'text-white/85 hover:text-white' : 'hover:text-primary-600 dark:hover:text-primary-300',
              )}
            >
              <T en={item.name} hi={item.nameHi} />
            </Link>
          ) : (
            <span
              className={cn(
                'line-clamp-1 font-semibold',
                light ? 'text-white' : 'text-text-soft',
              )}
            >
              <T en={item.name} hi={item.nameHi} />
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
