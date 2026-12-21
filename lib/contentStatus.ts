import type { Post } from '@/lib/types';
import { daysUntil } from '@/lib/utils';

export type PostLifecycle = 'expired' | 'closing-soon' | 'unverified' | 'active' | 'info';

/** Deadline window shown as urgent “Closing Soon”. */
export const CLOSING_SOON_DAYS = 5;
/** Published posts within this window get the “New” highlight. */
export const NEW_POST_DAYS = 3;

export interface PostStatus {
  lifecycle: PostLifecycle;
  expired: boolean;
  closingSoon: boolean;
  unverified: boolean;
  daysLeft: number | null;
  hasOfficialLink: boolean;
  /** Primary actionable link (external http/https only) if a real one exists. */
  primaryHref: string | null;
}

export const LINK_REQUIRED_CATEGORIES = [
  'latest-jobs',
  'result',
  'admit-card',
  'answer-key',
  'admission',
  'scholarship',
];

/** A real external URL (http/https). Placeholder "#" never qualifies. */
export function isRealExternalHref(href: string | undefined | null): href is string {
  if (!href) return false;
  if (!/^https?:\/\//i.test(href.trim())) return false;
  try {
    const u = new URL(href);
    return Boolean(u.hostname) && u.hostname.includes('.');
  } catch {
    return false;
  }
}

/** Any non-placeholder link: external http(s) or an internal absolute path. */
export function isUsableHref(href: string | undefined | null): href is string {
  if (!href) return false;
  const h = href.trim();
  if (h === '#' || h === '' || h.startsWith('javascript:')) return false;
  if (h.startsWith('/') && !h.startsWith('//')) return true;
  return isRealExternalHref(h);
}

export function getPostStatus(post: Post): PostStatus {
  const links = post.links ?? [];
  const daysLeft = post.lastDate ? daysUntil(post.lastDate) : null;
  const expired = daysLeft !== null && daysLeft < 0;
  const closingSoon = daysLeft !== null && daysLeft >= 0 && daysLeft <= CLOSING_SOON_DAYS;

  const realLinks = links.filter((l) => isRealExternalHref(l.href));
  const primary = realLinks.find((l) => l.primary) ?? realLinks[0] ?? null;
  const hasOfficialLink = Boolean(primary);
  const primaryHref = primary ? primary.href : null;

  const needsLink =
    post.verified === false ||
    links.length > 0 ||
    Boolean(post.lastDate) ||
    LINK_REQUIRED_CATEGORIES.includes(post.category);
  const unverified = !hasOfficialLink && needsLink && !expired;

  let lifecycle: PostLifecycle;
  if (expired) lifecycle = 'expired';
  else if (closingSoon) lifecycle = 'closing-soon';
  else if (unverified) lifecycle = 'unverified';
  else if (post.lastDate || realLinks.length > 0) lifecycle = 'active';
  else lifecycle = 'info';

  return {
    lifecycle,
    expired,
    closingSoon,
    unverified,
    daysLeft,
    hasOfficialLink,
    primaryHref,
  };
}

export function isExpiredPost(post: Post): boolean {
  return getPostStatus(post).expired;
}

export function isUnverifiedPost(post: Post): boolean {
  return getPostStatus(post).unverified;
}

export function isNewPost(post: Post, now = new Date()): boolean {
  if (post.badge === 'new') return true;
  const published = new Date(post.publishedAt).getTime();
  if (Number.isNaN(published)) return false;
  const ageDays = (now.getTime() - published) / (1000 * 60 * 60 * 24);
  return ageDays >= 0 && ageDays <= NEW_POST_DAYS;
}

function sortByDateDesc(a: Post, b: Post) {
  return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
}

/** Non-expired updates first, soonest deadline first. Used by ticker and Important Updates. */
export function getTimelyUpdates(posts: Post[], limit = 4): Post[] {
  return posts
    .filter((p) => !isExpiredPost(p))
    .sort((a, b) => {
      const ad = a.lastDate ? daysUntil(a.lastDate) : null;
      const bd = b.lastDate ? daysUntil(b.lastDate) : null;
      if (ad !== null && bd !== null) {
        if (ad !== bd && (ad <= CLOSING_SOON_DAYS || bd <= CLOSING_SOON_DAYS)) return ad - bd;
      }
      return sortByDateDesc(a, b);
    })
    .slice(0, limit);
}
