import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Info,
  Timer,
  Users,
  XCircle,
} from 'lucide-react';
import { OrgEmblem } from '@/components/OrgEmblem';
import { FreshBadge, StatusBadge } from '@/components/StatusBadge';
import { T } from '@/components/i18n/T';
import { getPostStatus, isNewPost, type PostStatus } from '@/lib/contentStatus';
import { formatDate } from '@/lib/utils';
import type { Post } from '@/lib/types';

function appStatus(
  post: Post,
  status: PostStatus,
): { label: React.ReactNode; tone: string; Icon: typeof CheckCircle2 } {
  if (post.badge === 'result-out') {
    return {
      label: <T en="Result Out" hi="रिजल्ट आउट" />,
      tone: 'border-success-200/70 bg-success-50 text-success-700 dark:border-success-500/20 dark:bg-success-500/10 dark:text-success-300',
      Icon: CheckCircle2,
    };
  }
  if (status.expired) {
    return {
      label: <T en="Applications Closed" hi="आवेदन बंद" />,
      tone: 'border-danger-200/70 bg-danger-50 text-danger-700 dark:border-danger-500/20 dark:bg-danger-500/10 dark:text-danger-300',
      Icon: XCircle,
    };
  }
  if (status.closingSoon) {
    return {
      label: <T en="Closing Soon" hi="जल्द बंद" />,
      tone: 'border-danger-200/70 bg-danger-50 text-danger-700 dark:border-danger-500/20 dark:bg-danger-500/10 dark:text-danger-300',
      Icon: Timer,
    };
  }
  if (status.unverified) {
    return {
      label: <T en="View Details" hi="विवरण देखें" />,
      tone: 'border-primary-200/70 bg-primary-50 text-primary-700 dark:border-primary-500/20 dark:bg-primary-500/10 dark:text-primary-300',
      Icon: ArrowRight,
    };
  }
  if (status.lifecycle === 'info') {
    return {
      label: <T en="Details Available" hi="विवरण उपलब्ध" />,
      tone: 'border-primary-200/70 bg-primary-50 text-primary-700 dark:border-primary-500/20 dark:bg-primary-500/10 dark:text-primary-300',
      Icon: Info,
    };
  }
  return {
    label: <T en="Applications Open" hi="आवेदन खुले" />,
    tone: 'border-success-200/70 bg-success-50 text-success-700 dark:border-success-500/20 dark:bg-success-500/10 dark:text-success-300',
    Icon: CheckCircle2,
  };
}

export function HomeJobCard({ post }: { post: Post }) {
  const href = `/${post.category}/${post.slug}`;
  const status = getPostStatus(post);
  const displayStatus = appStatus(post, status);
  const isNew = isNewPost(post);

  const facts = [
    post.totalPosts
      ? { key: 'vacancies', Icon: Users, value: post.totalPosts, labelEn: 'Vacancies', labelHi: 'पद' }
      : null,
    post.qualification?.length
      ? { key: 'qualification', Icon: GraduationCap, value: post.qualification.join(', '), labelEn: 'Qualification', labelHi: 'योग्यता' }
      : null,
    post.lastDate
      ? { key: 'last-date', Icon: CalendarDays, value: formatDate(post.lastDate), labelEn: 'Last Date', labelHi: 'अंतिम तिथि' }
      : null,
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));


  return (
    <Link
      href={href}
      className={`card-quiet group flex h-full flex-col bg-surface p-4 hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-card-hover dark:hover:border-primary-500/30 sm:p-5 ${
        isNew ? 'border-primary-200 dark:border-primary-500/40' : ''
      }`}
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        <OrgEmblem post={post} className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {post.organization ? (
              <p className="line-clamp-2 min-w-0 text-[11px] font-semibold leading-snug text-primary-700 dark:text-primary-300 sm:text-xs">
                {post.organization}
              </p>
            ) : null}
            <span className="ml-auto flex flex-wrap items-center gap-1.5">
              <StatusBadge badge={post.badge} />
              {isNew && post.badge !== 'new' ? <FreshBadge /> : null}
            </span>
          </div>
          <h3 className="mt-1 line-clamp-2 text-[14px] font-bold leading-snug tracking-tight text-navy transition-colors group-hover:text-primary-700 dark:text-text dark:group-hover:text-primary-300 sm:text-base">
            <T en={post.title} hi={post.titleHi} />
          </h3>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-[11px] leading-snug text-muted tabular-nums sm:text-xs">
            <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <T en="Published:" hi="जारी:" /> {formatDate(post.publishedAt)}
          </p>
        </div>
      </div>

      {facts.length ? (
        <div className="mt-3 grid gap-2 rounded-lg border border-border bg-surface-2/60 p-2.5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border sm:px-0 sm:py-2.5">
          {facts.map(({ key, Icon, value, labelEn, labelHi }) => (
            <div key={key} className="flex min-w-0 items-center justify-between gap-2 sm:flex-col sm:items-start sm:justify-start sm:px-2.5">
              <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold text-navy dark:text-text sm:text-xs">
                <Icon className="h-3.5 w-3.5 shrink-0 text-primary-600 dark:text-primary-300" aria-hidden="true" />
                <span className="truncate tabular-nums">{value}</span>
              </span>
              <span className="shrink-0 text-[10px] font-medium text-muted"><T en={labelEn} hi={labelHi} /></span>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-3">
        <span className={`inline-flex min-w-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold sm:text-[11px] ${displayStatus.tone}`}>
          <displayStatus.Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{displayStatus.label}</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-primary-700 transition-colors group-hover:text-primary-800 dark:text-primary-300 sm:text-xs">
          <T en="View Details" hi="विवरण देखें" />
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
