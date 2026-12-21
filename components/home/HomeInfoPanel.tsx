import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  Info,
  Timer,
} from 'lucide-react';
import { CategoryIcon } from '@/components/CategoryIcon';
import { T } from '@/components/i18n/T';
import { getPostStatus, isNewPost, type PostStatus } from '@/lib/contentStatus';
import { FreshBadge } from '@/components/StatusBadge';
import { getCategory } from '@/lib/content';
import { formatDate, cn } from '@/lib/utils';
import type { Post } from '@/lib/types';

function UpdateStatusPill({ post, status }: { post: Post; status: PostStatus }) {
  const base =
    'inline-flex shrink-0 items-center gap-1 rounded-pill border px-2 py-1 text-[11px] font-bold leading-none';

  if (post.badge === 'result-out') {
    return (
      <span
        className={cn(
          base,
          'border-success-200/70 bg-success-50 text-success-700 dark:border-success-500/20 dark:bg-success-500/10 dark:text-success-300',
        )}
      >
        <Award className="h-3 w-3" aria-hidden="true" />
        <T en="Result Out" hi="रिजल्ट आउट" />
      </span>
    );
  }
  if (status.closingSoon) {
    return (
      <span
        className={cn(
          base,
          'border-danger-200/70 bg-danger-50 text-danger-700 dark:border-danger-500/20 dark:bg-danger-500/10 dark:text-danger-300',
        )}
      >
        <Timer className="h-3 w-3" aria-hidden="true" />
        <T en="Closing Soon" hi="जल्द बंद" />
      </span>
    );
  }
  if (status.unverified) {
    return (
      <span className={cn(base, 'border-border bg-surface-2 text-text-soft')}>
        <AlertCircle className="h-3 w-3" aria-hidden="true" />
        <T en="Link Unavailable" hi="लिंक उपलब्ध नहीं" />
      </span>
    );
  }
  if (status.lifecycle === 'active') {
    return (
      <span
        className={cn(
          base,
          'border-success-200/70 bg-success-50 text-success-700 dark:border-success-500/20 dark:bg-success-500/10 dark:text-success-300',
        )}
      >
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        <T en="Applications Open" hi="आवेदन खुले" />
      </span>
    );
  }
  return (
    <span
      className={cn(
        base,
        'border-primary-200/70 bg-primary-50 text-primary-700 dark:border-primary-500/20 dark:bg-primary-500/10 dark:text-primary-300',
      )}
    >
      <Info className="h-3 w-3" aria-hidden="true" />
      <T en="Details Available" hi="विवरण उपलब्ध" />
    </span>
  );
}

function UpdateRow({ post, variant }: { post: Post; variant: 'timely' | 'compact' }) {
  const status = getPostStatus(post);
  const href = `/${post.category}/${post.slug}`;
  const cat = getCategory(post.category);
  const isNew = isNewPost(post);

  if (variant === 'compact') {
    return (
      <li>
        <Link
          href={href}
          className="group flex min-h-[56px] items-center gap-2.5 px-3.5 py-2.5 transition-colors hover:bg-surface-2 sm:px-4"
        >
          <span className="min-w-0 flex-1">
            <span className="line-clamp-2 block text-[13px] font-semibold leading-snug text-text transition-colors group-hover:text-primary-700 dark:group-hover:text-primary-300 sm:text-sm">
              <T en={post.title} hi={post.titleHi} />
            </span>
            <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <UpdateStatusPill post={post} status={status} />
              {isNew && post.badge !== 'new' ? <FreshBadge /> : null}
              <span className="inline-flex items-center gap-1 text-xs leading-none text-muted tabular-nums">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                {formatDate(post.publishedAt)}
              </span>
            </span>
          </span>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary-600"
            aria-hidden="true"
          />
        </Link>
      </li>
    );
  }

  return (
    <li>
      <Link
        href={href}
        className="group flex items-start gap-3 px-4 py-3 transition-colors hover:bg-surface-2 sm:px-5"
      >
        <span
          className="mt-0.5 hidden h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300 min-[380px]:grid"
          style={cat?.color ? { color: cat.color, backgroundColor: `${cat.color}18` } : undefined}
        >
          <CategoryIcon name={cat?.icon ?? 'file'} className="h-[18px] w-[18px]" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-1.5">
            <UpdateStatusPill post={post} status={status} />
            {isNew && post.badge !== 'new' ? <FreshBadge /> : null}
          </span>
          <span className="mt-1.5 line-clamp-2 block text-[13px] font-semibold leading-snug text-text transition-colors group-hover:text-primary-700 dark:group-hover:text-primary-300 sm:text-sm">
            <T en={post.title} hi={post.titleHi} />
          </span>
          <span className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs leading-snug text-muted tabular-nums">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <T en="Published:" hi="जारी:" /> {formatDate(post.publishedAt)}
            </span>
            {post.lastDate ? (
              <span className="inline-flex items-center gap-1">
                <Timer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <T en="Last date:" hi="अंतिम तिथि:" /> {formatDate(post.lastDate)}
              </span>
            ) : null}
          </span>
        </span>
        <ArrowRight
          className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary-600"
          aria-hidden="true"
        />
      </Link>
    </li>
  );
}

/**
 * Consistent white panel used for Important Updates and the three compact
 * Results / Admit Cards / Answer Keys panels. Renders only real non-expired
 * data supplied by the homepage; shows an honest fallback when empty.
 */
export function HomeInfoPanel({
  id,
  icon,
  titleEn,
  titleHi,
  href,
  linkEn = 'View All',
  linkHi = 'सभी देखें',
  posts,
  variant,
  className,
}: {
  id?: string;
  icon: ReactNode;
  titleEn: string;
  titleHi: string;
  href: string;
  linkEn?: string;
  linkHi?: string;
  posts: Post[];
  variant: 'timely' | 'compact';
  className?: string;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn('surface flex h-full flex-col overflow-hidden', className)}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200 [&>svg]:h-4 [&>svg]:w-4">
            {icon}
          </span>
          <h2
            id={id}
            className="min-w-0 text-balance font-display text-[1.0625rem] font-extrabold leading-tight tracking-tight text-navy dark:text-text sm:text-lg"
          >
            <T en={titleEn} hi={titleHi} />
          </h2>
        </div>
        <Link
          href={href}
          className="group/link inline-flex min-h-10 shrink-0 items-center gap-1 rounded-btn px-2 text-xs font-semibold text-primary-700 transition-colors hover:text-primary-800 dark:text-primary-300"
        >
          <T en={linkEn} hi={linkHi} />
          <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>

      {posts.length ? (
        <ul className={cn('divide-y divide-border', variant === 'compact' && 'flex-1')}>
          {posts.map((post) => (
            <UpdateRow key={post.slug} post={post} variant={variant} />
          ))}
        </ul>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 text-center">
          <p className="text-sm font-semibold text-text">
            <T en="No updates published yet" hi="अभी कोई अपडेट प्रकाशित नहीं" />
          </p>
          <p className="mt-1 max-w-[26ch] text-xs leading-relaxed text-muted">
            <T
              en="New verified notices will appear here once published."
              hi="नई सत्यापित सूचनाएं प्रकाशित होते ही यहां दिखेंगी।"
            />
          </p>
        </div>
      )}
    </section>
  );
}
