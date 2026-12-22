'use client';

import Link from 'next/link';
import {
  CalendarDays,
  Users,
  GraduationCap,
  Clock,
  CheckCircle2,
  XCircle,
  Timer,
  Award,
  ArrowRight,
  AlertCircle,
  Info,
} from 'lucide-react';
import { useContent } from '@/components/ContentProvider';
import { useLang } from '@/components/i18n/LanguageProvider';
import { CategoryIcon } from '@/components/CategoryIcon';
import { FreshBadge, StatusBadge } from '@/components/StatusBadge';
import { Countdown } from '@/components/Countdown';
import { OrgEmblem } from '@/components/OrgEmblem';
import { T } from '@/components/i18n/T';
import { formatDate } from '@/lib/utils';
import { getPostStatus, isNewPost, type PostStatus } from '@/lib/contentStatus';
import type { Post } from '@/lib/types';

function appStatus(post: Post, status: PostStatus): { label: React.ReactNode; tone: string; Icon: typeof CheckCircle2 } {
  if (post.badge === 'result-out') {
    return {
      label: <T en="Result Out" hi="रिजल्ट आउट" />,
      tone: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-300',
      Icon: Award,
    };
  }
  if (status.expired) {
    return {
      label: <T en="Applications Closed" hi="आवेदन बंद" />,
      tone: 'bg-danger-50 text-danger-700 dark:bg-danger-500/15 dark:text-danger-300',
      Icon: XCircle,
    };
  }
  if (status.closingSoon) {
    return {
      label: <T en="Closing Soon" hi="जल्द बंद" />,
      tone: 'bg-danger-50 text-danger-700 dark:bg-danger-500/15 dark:text-danger-300',
      Icon: Timer,
    };
  }
  if (status.unverified) {
    return {
      label: <T en="View Details" hi="विवरण देखें" />,
      tone: 'bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300',
      Icon: ArrowRight,
    };
  }
  if (status.lifecycle === 'info') {
    return {
      label: <T en="Details Available" hi="जानकारी उपलब्ध" />,
      tone: 'bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300',
      Icon: Info,
    };
  }
  return {
    label: <T en="Applications Open" hi="आवेदन खुले हैं" />,
    tone: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-300',
    Icon: CheckCircle2,
  };
}

function highlightText(text: string, query: string) {
  const terms = query.trim().split(/\s+/).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!terms.length) return text;
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const parts = text.split(new RegExp(`(${escaped.join('|')})`, 'gi'));
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded-[3px] bg-gold-100 px-0.5 text-navy dark:bg-gold-500/25 dark:text-gold-100">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function PostCard({ post, highlight = '' }: { post: Post; highlight?: string }) {
  const { categories } = useContent();
  const { lang } = useLang();
  const cat = categories.find((c) => c.slug === post.category);
  const href = `/${post.category}/${post.slug}`;
  const postStatus = getPostStatus(post);
  const status = appStatus(post, postStatus);
  const isNew = isNewPost(post);
  const hasFacts = Boolean(post.totalPosts || post.qualification?.length || post.lastDate);
  const accent = cat?.color ?? '#1c44b4';

  return (
    <Link
      href={href}
      className={`card-quiet group flex flex-col overflow-hidden bg-surface p-3 hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-card-hover dark:hover:border-primary-500/30 sm:p-4 ${
        isNew ? 'border-primary-200 dark:border-primary-500/40' : ''
      }`}
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        <OrgEmblem post={post} className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <StatusBadge badge={post.badge} />
            {isNew && post.badge !== 'new' ? <FreshBadge /> : null}
            {cat ? (
              <span className="inline-flex max-w-full items-center gap-1 truncate text-[10px] font-semibold text-muted sm:text-[11px]">
                <CategoryIcon name={cat.icon} className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
                <span className="truncate"><T en={cat.en} hi={cat.hi} /></span>
              </span>
            ) : null}
            <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-medium text-muted tabular-nums sm:text-[11px]">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {formatDate(post.publishedAt)}
            </span>
          </div>

          <h3 className="mt-1.5 line-clamp-2 text-[14px] font-bold leading-snug text-navy transition-colors group-hover:text-primary-700 dark:text-text dark:group-hover:text-primary-300 sm:text-base">
            {highlight ? highlightText(lang === 'hi' && post.titleHi ? post.titleHi : post.title, highlight) : <T en={post.title} hi={post.titleHi} />}
          </h3>
          <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-muted sm:text-[13px]">
            {highlight ? highlightText(lang === 'hi' && post.excerptHi ? post.excerptHi : post.excerpt, highlight) : <T en={post.excerpt} hi={post.excerptHi} />}
          </p>
        </div>
      </div>

      {hasFacts ? (
        <div className="mt-3 grid gap-2 rounded-lg border border-border bg-surface-2/60 p-2.5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border sm:px-0 sm:py-2.5">
          <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col sm:items-start sm:justify-start sm:px-2.5">
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-navy dark:text-text sm:text-xs">
              <Users className="h-3.5 w-3.5 shrink-0 text-primary-600 dark:text-primary-300" aria-hidden="true" />
              <span className="truncate tabular-nums">{post.totalPosts ?? '—'}</span>
            </span>
            <span className="text-[10px] font-medium text-muted"><T en="Vacancies" hi="पद" /></span>
          </div>
          <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col sm:items-start sm:justify-start sm:px-2.5">
            <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold text-navy dark:text-text sm:text-xs">
              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-primary-600 dark:text-primary-300" aria-hidden="true" />
              <span className="truncate">{post.qualification?.[0] ?? '—'}</span>
            </span>
            <span className="shrink-0 text-[10px] font-medium text-muted"><T en="Qualification" hi="योग्यता" /></span>
          </div>
          <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col sm:items-start sm:justify-start sm:px-2.5">
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-navy dark:text-text sm:text-xs">
              <Clock className="h-3.5 w-3.5 shrink-0 text-primary-600 dark:text-primary-300" aria-hidden="true" />
              <span className="truncate">{post.lastDate ? <Countdown lastDate={post.lastDate} plain /> : '—'}</span>
            </span>
            <span className="text-[10px] font-medium text-muted"><T en="Last Date" hi="अंतिम तिथि" /></span>
          </div>
        </div>
      ) : null}

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-3">
        <span className={`inline-flex min-w-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold sm:text-[11px] ${status.tone}`}>
          <status.Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{status.label}</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-primary-700 transition-colors group-hover:text-primary-800 dark:text-primary-300 sm:text-xs">
          <T en="View Details" hi="विवरण देखें" />
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function PostRow({ post }: { post: Post }) {
  const href = `/${post.category}/${post.slug}`;
  const status = getPostStatus(post);
  const dotTone = status.expired
    ? 'bg-danger-500'
    : status.closingSoon
      ? 'bg-danger-500'
      : status.unverified
        ? 'bg-border-strong'
        : 'bg-primary-600';

  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-btn px-2.5 py-2.5 transition-colors hover:bg-surface-2"
    >
      <span className={`h-2 w-2 shrink-0 rounded-full ${dotTone}`} aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="line-clamp-1 block text-sm font-semibold leading-snug text-text transition-colors group-hover:text-primary-600 dark:group-hover:text-primary-300">
          <T en={post.title} hi={post.titleHi} />
        </span>
        <span className="mt-0.5 block truncate text-xs text-muted">
          {post.totalPosts ? `${post.totalPosts} posts · ` : ''}
          {post.qualification?.[0] ? `${post.qualification[0]} · ` : ''}
          {formatDate(post.publishedAt)}
        </span>
      </span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary-600" aria-hidden="true" />
    </Link>
  );
}
